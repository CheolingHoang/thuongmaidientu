import { del, list, put } from '@vercel/blob';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
  AdminMemberUpdatePatch,
  FeedbackItem,
  PortalTask,
  ScoringSettings,
  SiteContentOverrides,
  TaskStatus,
  TaskSubmissions,
  UserProfile,
  UserRole
} from '../src-portal/types/portal';
import {
  createInitialFeedbacks,
  createInitialTasks,
  createInitialUserProfiles,
  DEFAULT_SCORING_SETTINGS,
  DEFAULT_TEAM_PASSWORD,
  PRESET_TEAM_ACCOUNTS
} from './_seed.js';

interface PersistedPortalState {
  version: number;
  users: UserProfile[];
  tasks: PortalTask[];
  feedbacksByTask: Record<string, FeedbackItem[]>;
  scoring: ScoringSettings;
  passwordHashes: Record<string, string>;
  siteContent?: SiteContentOverrides;
}

interface TokenClaims {
  uid: string;
  role: UserRole;
  exp: number;
}

const SNAPSHOT_PREFIX = 'portal-state/snap-';

function getSigningSecret(): string {
  return process.env.PORTAL_AUTH_SECRET || process.env.BLOB_READ_WRITE_TOKEN || 'nutifood-local-secret';
}

function hashPassword(password: string): string {
  return createHash('sha256')
    .update(`${getSigningSecret()}::${password}`)
    .digest('hex');
}

function signToken(claims: TokenClaims): string {
  const payload = Buffer.from(JSON.stringify(claims), 'utf8').toString('base64url');
  const sig = createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string | null): TokenClaims | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = createHmac('sha256', getSigningSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as TokenClaims;
    if (!claims.uid || !claims.exp || claims.exp < Date.now()) return null;
    return claims;
  } catch {
    return null;
  }
}

function getBearerToken(request: Request): string | null {
  const authHeader = request.headers.get('authorization') || '';
  if (authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

function buildSeedState(): PersistedPortalState {
  const now = new Date().toISOString();
  const passwordHashes: Record<string, string> = {};
  for (const acc of PRESET_TEAM_ACCOUNTS) {
    passwordHashes[acc.email.toLowerCase()] = hashPassword(acc.password);
  }
  return {
    version: 1,
    users: createInitialUserProfiles(now),
    tasks: createInitialTasks(now),
    feedbacksByTask: createInitialFeedbacks(now),
    scoring: DEFAULT_SCORING_SETTINGS,
    passwordHashes
  };
}

async function readState(): Promise<PersistedPortalState> {
  let sorted;
  try {
    const { blobs } = await list({ prefix: SNAPSHOT_PREFIX, limit: 100 });
    sorted = [...blobs].sort((a, b) => a.pathname.localeCompare(b.pathname));
  } catch {
    throw new Error(
      'Kho lưu trữ đám mây (Vercel Blob) đang tạm ngưng hoặc vượt hạn mức — vui lòng kiểm tra Vercel Storage hoặc cấu hình Firebase.'
    );
  }
  if (sorted.length === 0) {
    const seeded = buildSeedState();
    await writeState(seeded);
    return seeded;
  }
  const latest = sorted[sorted.length - 1];
  const resp = await fetch(`${latest.url}?t=${Date.now()}`, { cache: 'no-store' });
  if (!resp.ok) {
    throw new Error(
      'Kho lưu trữ đám mây (Vercel Blob) đang tạm ngưng hoặc vượt hạn mức — vui lòng kiểm tra Vercel Storage hoặc cấu hình Firebase.'
    );
  }
  const parsed = (await resp.json()) as PersistedPortalState;
  if (!parsed.passwordHashes) {
    parsed.passwordHashes = {};
  }
  return parsed;
}

async function writeState(state: PersistedPortalState): Promise<void> {
  const stamp = String(Date.now()).padStart(15, '0');
  const suffix = Math.random().toString(36).slice(2, 8);
  const pathname = `${SNAPSHOT_PREFIX}${stamp}-${suffix}.json`;
  await put(pathname, JSON.stringify(state), {
    access: 'public',
    addRandomSuffix: false,
    contentType: 'application/json'
  });
  const { blobs } = await list({ prefix: SNAPSHOT_PREFIX, limit: 100 });
  const sorted = [...blobs].sort((a, b) => a.pathname.localeCompare(b.pathname));
  if (sorted.length > 3) {
    const stale = sorted.slice(0, sorted.length - 3).map((item) => item.url);
    await del(stale);
  }
}

function toPublicPayload(state: PersistedPortalState, currentUser: UserProfile | null) {
  return {
    ok: true,
    users: state.users,
    tasks: [...state.tasks].sort((a, b) => a.order - b.order),
    feedbacksByTask: state.feedbacksByTask,
    scoring: state.scoring,
    siteContent: state.siteContent || {},
    currentUser
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

export async function GET(request: Request): Promise<Response> {
  try {
    const state = await readState();
    const claims = verifyToken(getBearerToken(request));
    const currentUser = claims
      ? state.users.find((u) => u.uid === claims.uid) || null
      : null;
    return jsonResponse(toPublicPayload(state, currentUser));
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : 'Lỗi tải dữ liệu hệ thống.' },
      500
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const action = String(body.action || '');
    const state = await readState();

    if (action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const expectedRole = body.expectedRole ? String(body.expectedRole) : '';

      const user = state.users.find((u) => u.email.toLowerCase() === email);
      if (!user) {
        return jsonResponse(
          { ok: false, error: 'Email này chưa có trong danh sách 10 thành viên của nhóm.' },
          401
        );
      }
      const storedHash =
        state.passwordHashes[email] || hashPassword(DEFAULT_TEAM_PASSWORD);
      if (hashPassword(password) !== storedHash) {
        return jsonResponse(
          { ok: false, error: 'Mật khẩu chưa chính xác. Bạn kiểm tra lại giúp nhé.' },
          401
        );
      }

      if (expectedRole === 'member' && user.role === 'admin') {
        return jsonResponse(
          {
            ok: false,
            error: 'Tài khoản Nhóm trưởng vui lòng đăng nhập tại trang Quản trị riêng.'
          },
          403
        );
      }
      if (expectedRole === 'admin' && user.role !== 'admin') {
        return jsonResponse(
          {
            ok: false,
            error: 'Trang này chỉ dành cho Nhóm trưởng. Thành viên vui lòng đăng nhập ở Trang Thành viên.'
          },
          403
        );
      }

      const token = signToken({
        uid: user.uid,
        role: user.role,
        exp: Date.now() + 14 * 24 * 60 * 60 * 1000
      });

      return jsonResponse({
        ...toPublicPayload(state, user),
        token,
        user
      });
    }

    const claims = verifyToken(getBearerToken(request));
    if (!claims) {
      return jsonResponse(
        { ok: false, error: 'Phiên đăng nhập đã hết hạn. Bạn vui lòng đăng nhập lại.' },
        401
      );
    }

    const actor = state.users.find((u) => u.uid === claims.uid);
    if (!actor) {
      return jsonResponse({ ok: false, error: 'Không tìm thấy tài khoản.' }, 401);
    }

    const now = new Date().toISOString();

    if (action === 'claim_task') {
      const taskId = String(body.taskId || '');
      const targetTask = state.tasks.find((t) => t.id === taskId);
      if (!targetTask) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy phần việc này.' }, 404);
      }
      if (actor.claimedTaskId) {
        return jsonResponse(
          { ok: false, error: 'Bạn đã chọn một phần việc khác rồi.' },
          409
        );
      }
      if (targetTask.claimedBy !== null) {
        return jsonResponse(
          {
            ok: false,
            error: `Phần việc này đã có ${targetTask.claimedByName || 'bạn khác'} nhận rồi.`
          },
          409
        );
      }

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.map((u) =>
          u.uid === actor.uid ? { ...u, claimedTaskId: taskId, updatedAt: now } : u
        ),
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                claimedBy: actor.uid,
                claimedByName: actor.name,
                claimedAt: now,
                status: 'in_progress',
                updatedAt: now
              }
            : t
        )
      };
      await writeState(nextState);
      const updatedActor = nextState.users.find((u) => u.uid === actor.uid) || null;
      return jsonResponse(toPublicPayload(nextState, updatedActor));
    }

    if (action === 'save_submissions') {
      const taskId = String(body.taskId || '');
      const submissions = body.submissions as TaskSubmissions;
      const status = String(body.status || 'in_progress') as TaskStatus;
      const targetTask = state.tasks.find((t) => t.id === taskId);
      if (!targetTask) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy phần việc.' }, 404);
      }
      const isOwner = targetTask.claimedBy === actor.uid;
      if (actor.role !== 'admin' && !isOwner) {
        return jsonResponse({ ok: false, error: 'Bạn không có quyền sửa phần việc này.' }, 403);
      }
      const nextStatus: TaskStatus =
        actor.role === 'admin'
          ? status
          : status === 'submitted'
            ? 'submitted'
            : targetTask.status === 'needs_revision'
              ? 'needs_revision'
              : 'in_progress';

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                submissions: submissions || { images: {}, texts: {}, links: [] },
                status: nextStatus,
                updatedAt: now
              }
            : t
        )
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'update_status') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được duyệt trạng thái.' }, 403);
      }
      const taskId = String(body.taskId || '');
      const status = String(body.status || 'in_progress') as TaskStatus;
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, status, updatedAt: now } : t
        )
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'update_task_meta') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được sửa đề bài.' }, 403);
      }
      const taskId = String(body.taskId || '');
      const patch = body.patch as Pick<
        PortalTask,
        'title' | 'description' | 'type' | 'slots' | 'fields' | 'deadline'
      >;
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, ...patch, updatedAt: now } : t
        )
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'unlock_reassign') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được mở khóa nhiệm vụ.' }, 403);
      }
      const taskId = String(body.taskId || '');
      const newAssigneeUid = body.newAssigneeUid ? String(body.newAssigneeUid) : null;
      const clearSubmissions = Boolean(body.clearSubmissions);

      const targetTask = state.tasks.find((t) => t.id === taskId);
      if (!targetTask) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy nhiệm vụ.' }, 404);
      }

      const newAssignee = newAssigneeUid
        ? state.users.find((u) => u.uid === newAssigneeUid) || null
        : null;
      if (newAssigneeUid && !newAssignee) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy thành viên được chọn.' }, 404);
      }

      const oldAssigneeUid = targetTask.claimedBy;
      const prevTaskOfNewAssignee = newAssignee?.claimedTaskId || null;

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.map((u) => {
          if (u.uid === oldAssigneeUid && u.uid !== newAssigneeUid) {
            return { ...u, claimedTaskId: null, updatedAt: now };
          }
          if (u.uid === newAssigneeUid) {
            return { ...u, claimedTaskId: taskId, updatedAt: now };
          }
          return u;
        }),
        tasks: state.tasks.map((t) => {
          if (prevTaskOfNewAssignee && t.id === prevTaskOfNewAssignee && t.id !== taskId) {
            return {
              ...t,
              claimedBy: null,
              claimedByName: null,
              claimedAt: null,
              status: 'available',
              updatedAt: now
            };
          }
          if (t.id === taskId) {
            return {
              ...t,
              claimedBy: newAssignee ? newAssignee.uid : null,
              claimedByName: newAssignee ? newAssignee.name : null,
              claimedAt: newAssignee ? now : null,
              status: newAssignee ? 'in_progress' : 'available',
              submissions: clearSubmissions
                ? { images: {}, texts: {}, links: [] }
                : t.submissions,
              updatedAt: now
            };
          }
          return t;
        })
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'add_feedback') {
      const taskId = String(body.taskId || '');
      const message = String(body.message || '').trim();
      const isRevisionRequest = actor.role === 'admin' && Boolean(body.isRevisionRequest);
      if (!message) {
        return jsonResponse({ ok: false, error: 'Nội dung tin nhắn không được trống.' }, 400);
      }
      const existing = state.feedbacksByTask[taskId] || [];
      const item: FeedbackItem = {
        id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        taskId,
        authorId: actor.uid,
        authorName: actor.name,
        authorAvatarUrl: actor.avatarUrl || '',
        authorRole: actor.role,
        message,
        isRevisionRequest,
        resolved: false,
        resolvedBy: null,
        resolvedByName: null,
        resolvedAt: null,
        createdAt: now
      };
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        feedbacksByTask: {
          ...state.feedbacksByTask,
          [taskId]: [...existing, item]
        },
        tasks: state.tasks.map((t) =>
          t.id === taskId && isRevisionRequest
            ? { ...t, status: 'needs_revision', updatedAt: now }
            : t
        )
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'resolve_feedback') {
      const taskId = String(body.taskId || '');
      const feedbackId = String(body.feedbackId || '');
      const targetTask = state.tasks.find((t) => t.id === taskId);
      if (!targetTask) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy nhiệm vụ.' }, 404);
      }
      if (actor.role !== 'admin' && targetTask.claimedBy !== actor.uid) {
        return jsonResponse({ ok: false, error: 'Bạn không có quyền xác nhận mục này.' }, 403);
      }
      const existing = state.feedbacksByTask[taskId] || [];
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        feedbacksByTask: {
          ...state.feedbacksByTask,
          [taskId]: existing.map((fb) =>
            fb.id === feedbackId
              ? {
                  ...fb,
                  resolved: true,
                  resolvedBy: actor.uid,
                  resolvedByName: actor.name,
                  resolvedAt: now
                }
              : fb
          )
        }
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'update_profile') {
      const targetUid = String(body.uid || actor.uid);
      if (actor.role !== 'admin' && actor.uid !== targetUid) {
        return jsonResponse({ ok: false, error: 'Bạn chỉ được sửa hồ sơ của mình.' }, 403);
      }
      const patch = body.patch as Pick<UserProfile, 'name' | 'mssv' | 'phone' | 'avatarUrl'>;
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.map((u) =>
          u.uid === targetUid ? { ...u, ...patch, updatedAt: now } : u
        ),
        tasks: state.tasks.map((t) =>
          t.claimedBy === targetUid ? { ...t, claimedByName: patch.name, updatedAt: now } : t
        )
      };
      await writeState(nextState);
      const updatedActor = nextState.users.find((u) => u.uid === actor.uid) || null;
      return jsonResponse(toPublicPayload(nextState, updatedActor));
    }

    if (action === 'update_scoring') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được chỉnh điểm.' }, 403);
      }
      const targetUid = String(body.uid || '');
      const patch = body.patch as {
        basePoints?: number;
        bonusPoints?: number;
        role?: UserRole;
      };
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.map((u) =>
          u.uid === targetUid ? { ...u, ...patch, updatedAt: now } : u
        )
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'update_weights') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được đổi công thức điểm.' }, 403);
      }
      const settings = body.settings as ScoringSettings;
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        scoring: settings
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'create_member') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được thêm thành viên.' }, 403);
      }
      const params = body.params as {
        name: string;
        email: string;
        password: string;
        mssv: string;
        phone: string;
        role: UserRole;
        basePoints: number;
      };
      const normalizedEmail = params.email.trim().toLowerCase();
      if (state.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return jsonResponse({ ok: false, error: 'Email này đã có trong nhóm.' }, 409);
      }
      const created: UserProfile = {
        uid: `user-${Date.now()}`,
        name: params.name.trim(),
        email: params.email.trim(),
        mssv: params.mssv.trim(),
        phone: params.phone.trim(),
        avatarUrl: '',
        role: params.role === 'admin' ? 'admin' : 'member',
        claimedTaskId: null,
        bonusPoints: 0,
        basePoints: Number(params.basePoints) || 0,
        createdAt: now,
        updatedAt: now
      };
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: [...state.users, created],
        passwordHashes: {
          ...state.passwordHashes,
          [normalizedEmail]: hashPassword(params.password || DEFAULT_TEAM_PASSWORD)
        }
      };
      await writeState(nextState);
      return jsonResponse({ ...toPublicPayload(nextState, actor), created });
    }

    if (action === 'update_member') {
      if (actor.role !== 'admin') {
        return jsonResponse(
          { ok: false, error: 'Chỉ Nhóm trưởng được chỉnh sửa tài khoản thành viên.' },
          403
        );
      }
      const targetUid = String(body.uid || '');
      const patch = body.patch as AdminMemberUpdatePatch | undefined;
      if (!patch || typeof patch !== 'object') {
        return jsonResponse({ ok: false, error: 'Thiếu dữ liệu cập nhật.' }, 400);
      }
      const target = state.users.find((u) => u.uid === targetUid);
      if (!target) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy tài khoản thành viên.' }, 404);
      }
      const nextName = String(patch.name ?? '').trim();
      const nextEmail = String(patch.email ?? '').trim();
      const normalizedNewEmail = nextEmail.toLowerCase();
      const oldEmailNormalized = target.email.toLowerCase();

      if (!nextName) {
        return jsonResponse({ ok: false, error: 'Họ và tên không được để trống.' }, 400);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
        return jsonResponse({ ok: false, error: 'Email đăng nhập không hợp lệ.' }, 400);
      }
      if (
        normalizedNewEmail !== oldEmailNormalized &&
        state.users.some(
          (u) => u.uid !== targetUid && u.email.toLowerCase() === normalizedNewEmail
        )
      ) {
        return jsonResponse({ ok: false, error: 'Email này đã được dùng bởi tài khoản khác.' }, 409);
      }

      const nextRole: UserRole = patch.role === 'admin' ? 'admin' : 'member';
      if (target.role === 'admin' && nextRole === 'member') {
        const adminCount = state.users.filter((u) => u.role === 'admin').length;
        if (adminCount <= 1) {
          return jsonResponse(
            { ok: false, error: 'Không thể hạ quyền Nhóm trưởng duy nhất.' },
            400
          );
        }
      }

      const rawNewPassword =
        typeof patch.newPassword === 'string' ? patch.newPassword.trim() : '';
      if (rawNewPassword.length > 0 && rawNewPassword.length < 4) {
        return jsonResponse(
          { ok: false, error: 'Mật khẩu mới phải có ít nhất 4 ký tự.' },
          400
        );
      }

      const nextHashes = { ...state.passwordHashes };
      if (normalizedNewEmail !== oldEmailNormalized) {
        const existingHash =
          nextHashes[oldEmailNormalized] || hashPassword(DEFAULT_TEAM_PASSWORD);
        nextHashes[normalizedNewEmail] = existingHash;
        delete nextHashes[oldEmailNormalized];
      }
      if (rawNewPassword.length >= 4) {
        nextHashes[normalizedNewEmail] = hashPassword(rawNewPassword);
      }

      const nextBasePoints = Math.max(0, Number(patch.basePoints) || 0);
      const nextBonusPoints = Math.min(20, Math.max(0, Number(patch.bonusPoints) || 0));

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.map((u) =>
          u.uid === targetUid
            ? {
                ...u,
                name: nextName,
                email: nextEmail,
                mssv: String(patch.mssv ?? '').trim(),
                phone: String(patch.phone ?? '').trim(),
                role: nextRole,
                basePoints: nextBasePoints,
                bonusPoints: nextBonusPoints,
                updatedAt: now
              }
            : u
        ),
        tasks: state.tasks.map((t) =>
          t.claimedBy === targetUid ? { ...t, claimedByName: nextName, updatedAt: now } : t
        ),
        passwordHashes: nextHashes
      };
      await writeState(nextState);
      const updatedActor = nextState.users.find((u) => u.uid === actor.uid) || null;
      return jsonResponse(toPublicPayload(nextState, updatedActor));
    }

    if (action === 'delete_member') {
      if (actor.role !== 'admin') {
        return jsonResponse(
          { ok: false, error: 'Chỉ Nhóm trưởng được xóa tài khoản thành viên.' },
          403
        );
      }
      const targetUid = String(body.uid || '');
      const target = state.users.find((u) => u.uid === targetUid);
      if (!target) {
        return jsonResponse({ ok: false, error: 'Không tìm thấy tài khoản thành viên.' }, 404);
      }
      if (target.uid === actor.uid) {
        return jsonResponse(
          { ok: false, error: 'Không thể tự xóa tài khoản đang đăng nhập.' },
          400
        );
      }
      if (target.role === 'admin') {
        const adminCount = state.users.filter((u) => u.role === 'admin').length;
        if (adminCount <= 1) {
          return jsonResponse(
            { ok: false, error: 'Không thể xóa Nhóm trưởng duy nhất.' },
            400
          );
        }
      }

      const nextHashes = { ...state.passwordHashes };
      delete nextHashes[target.email.toLowerCase()];

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: state.users.filter((u) => u.uid !== targetUid),
        tasks: state.tasks.map((t) =>
          t.claimedBy === targetUid
            ? {
                ...t,
                claimedBy: null,
                claimedByName: null,
                claimedAt: null,
                status: 'available',
                updatedAt: now
              }
            : t
        ),
        passwordHashes: nextHashes
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'update_site_content') {
      if (actor.role !== 'admin') {
        return jsonResponse(
          { ok: false, error: 'Chỉ Nhóm trưởng được chỉnh sửa nội dung trang chính.' },
          403
        );
      }
      const rawContent = body.siteContent;
      let nextSiteContent: SiteContentOverrides;
      if (rawContent === null) {
        nextSiteContent = {};
      } else if (rawContent && typeof rawContent === 'object' && !Array.isArray(rawContent)) {
        nextSiteContent = {
          ...(rawContent as SiteContentOverrides),
          updatedAt: now
        };
      } else {
        return jsonResponse({ ok: false, error: 'Dữ liệu trang chính không hợp lệ.' }, 400);
      }

      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        siteContent: nextSiteContent
      };
      await writeState(nextState);
      return jsonResponse(toPublicPayload(nextState, actor));
    }

    if (action === 'reset_seed') {
      if (actor.role !== 'admin') {
        return jsonResponse({ ok: false, error: 'Chỉ Nhóm trưởng được đồng bộ danh sách.' }, 403);
      }
      const resetMode = String(body.mode || 'sync');
      if (resetMode === 'reset') {
        const fresh = buildSeedState();
        await writeState(fresh);
        const freshActor = fresh.users.find((u) => u.uid === actor.uid) || fresh.users[0];
        return jsonResponse({
          ...toPublicPayload(fresh, freshActor),
          createdAccounts: 10,
          skippedAccounts: 0,
          seededTasks: 9
        });
      }

      let createdAccounts = 0;
      let skippedAccounts = 0;
      const nextUsers = [...state.users];
      const nextHashes = { ...state.passwordHashes };
      for (const preset of PRESET_TEAM_ACCOUNTS) {
        const exists = nextUsers.some(
          (u) => u.email.toLowerCase() === preset.email.toLowerCase()
        );
        if (exists) {
          skippedAccounts += 1;
        } else {
          nextUsers.push({
            uid: preset.uid,
            name: preset.name,
            email: preset.email,
            mssv: preset.mssv,
            phone: preset.phone,
            avatarUrl: '',
            role: preset.role,
            claimedTaskId: null,
            bonusPoints: 0,
            basePoints: preset.basePoints,
            createdAt: now,
            updatedAt: now
          });
          nextHashes[preset.email.toLowerCase()] = hashPassword(preset.password);
          createdAccounts += 1;
        }
      }
      const nextState: PersistedPortalState = {
        ...state,
        version: state.version + 1,
        users: nextUsers,
        passwordHashes: nextHashes
      };
      await writeState(nextState);
      return jsonResponse({
        ...toPublicPayload(nextState, actor),
        createdAccounts,
        skippedAccounts,
        seededTasks: 0
      });
    }

    return jsonResponse({ ok: false, error: 'Yêu cầu không hợp lệ.' }, 400);
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err instanceof Error ? err.message : 'Lỗi xử lý máy chủ.' },
      500
    );
  }
}
