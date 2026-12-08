import {
  FeedbackItem,
  PortalTask,
  ScoringSettings,
  TaskStatus,
  TaskSubmissions,
  UserProfile,
  UserRole
} from '../types/portal';
import {
  createInitialTasks,
  createInitialUserProfiles,
  DEFAULT_SCORING_SETTINGS,
  DEFAULT_TEAM_PASSWORD,
  PRESET_TEAM_ACCOUNTS
} from '../utils/seedData';

const STORAGE_STATE_KEY = 'nutifood_growplus_portal_demo_v1';
const STORAGE_SESSION_KEY = 'nutifood_growplus_portal_demo_uid_v1';
const CHANNEL_NAME = 'nutifood_growplus_portal_sync_v1';

interface DemoState {
  users: UserProfile[];
  tasks: PortalTask[];
  feedbacksByTask: Record<string, FeedbackItem[]>;
  scoring: ScoringSettings;
  passwords: Record<string, string>;
}

const listeners = new Set<() => void>();
let channel: BroadcastChannel | null = null;

if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  channel = new BroadcastChannel(CHANNEL_NAME);
  channel.onmessage = () => {
    notifyListeners();
  };
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function buildInitialDemoState(): DemoState {
  const now = new Date().toISOString();
  const passwords: Record<string, string> = {};
  for (const preset of PRESET_TEAM_ACCOUNTS) {
    passwords[preset.email.toLowerCase()] = preset.password;
  }
  return {
    users: createInitialUserProfiles(now),
    tasks: createInitialTasks(now),
    feedbacksByTask: {},
    scoring: DEFAULT_SCORING_SETTINGS,
    passwords
  };
}

function readDemoState(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (!raw) {
      const initial = buildInitialDemoState();
      localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as DemoState;
  } catch {
    const initial = buildInitialDemoState();
    return initial;
  }
}

function writeDemoState(next: DemoState) {
  localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(next));
  channel?.postMessage({ type: 'sync', at: Date.now() });
  notifyListeners();
}

export function getDemoSessionUid(): string | null {
  try {
    return localStorage.getItem(STORAGE_SESSION_KEY);
  } catch {
    return null;
  }
}

export function setDemoSessionUid(uid: string | null) {
  try {
    if (uid) {
      localStorage.setItem(STORAGE_SESSION_KEY, uid);
    } else {
      localStorage.removeItem(STORAGE_SESSION_KEY);
    }
  } catch {
    return;
  }
  notifyListeners();
}

export function subscribeDemoData(
  callbacks: {
    onUsers: (users: UserProfile[]) => void;
    onTasks: (tasks: PortalTask[]) => void;
    onFeedbacks: (taskId: string, list: FeedbackItem[]) => void;
    onScoring: (settings: ScoringSettings) => void;
  }
): () => void {
  const emit = () => {
    const state = readDemoState();
    callbacks.onUsers(state.users);
    callbacks.onTasks([...state.tasks].sort((a, b) => a.order - b.order));
    callbacks.onScoring(state.scoring);
    for (const task of state.tasks) {
      callbacks.onFeedbacks(task.id, state.feedbacksByTask[task.id] || []);
    }
  };

  emit();
  listeners.add(emit);

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_STATE_KEY) {
      emit();
    }
  };
  window.addEventListener('storage', onStorage);

  return () => {
    listeners.delete(emit);
    window.removeEventListener('storage', onStorage);
  };
}

export async function demoSignIn(email: string, password: string): Promise<UserProfile> {
  const state = readDemoState();
  const normalized = email.trim().toLowerCase();
  const found = state.users.find((u) => u.email.toLowerCase() === normalized);
  if (!found) {
    throw new Error('Email chưa tồn tại trong danh sách 10 thành viên nhóm.');
  }
  const expected = state.passwords[normalized] || DEFAULT_TEAM_PASSWORD;
  if (password !== expected) {
    throw new Error('Mật khẩu chưa chính xác. Mật khẩu mặc định là GrowPlus@2026.');
  }
  setDemoSessionUid(found.uid);
  return found;
}

export async function demoSignOut(): Promise<void> {
  setDemoSessionUid(null);
}

export async function demoClaimTask(taskId: string, user: UserProfile): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  const freshUser = state.users.find((u) => u.uid === user.uid);
  const targetTask = state.tasks.find((t) => t.id === taskId);

  if (!freshUser || !targetTask) {
    throw new Error('Không tìm thấy dữ liệu thành viên hoặc nhiệm vụ.');
  }
  if (freshUser.claimedTaskId) {
    throw new Error('Bạn đã nhận một nhiệm vụ khác rồi. Chỉ Admin mới có thể mở khóa.');
  }
  if (targetTask.claimedBy !== null) {
    throw new Error(
      `Nhiệm vụ đã được nhận bởi ${targetTask.claimedByName || 'thành viên khác'}.`
    );
  }

  const nextState: DemoState = {
    ...state,
    users: state.users.map((u) =>
      u.uid === user.uid ? { ...u, claimedTaskId: taskId, updatedAt: now } : u
    ),
    tasks: state.tasks.map((t) =>
      t.id === taskId
        ? {
            ...t,
            claimedBy: user.uid,
            claimedByName: freshUser.name,
            claimedAt: now,
            status: 'in_progress',
            updatedAt: now
          }
        : t
    )
  };
  writeDemoState(nextState);
}

export async function demoSaveTaskSubmissions(
  taskId: string,
  submissions: TaskSubmissions,
  status: TaskStatus
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  writeDemoState({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === taskId ? { ...t, submissions, status, updatedAt: now } : t
    )
  });
}

export async function demoUpdateTaskStatus(
  taskId: string,
  status: TaskStatus
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  writeDemoState({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === taskId ? { ...t, status, updatedAt: now } : t
    )
  });
}

export async function demoUpdateTaskMeta(
  taskId: string,
  patch: Pick<
    PortalTask,
    'title' | 'description' | 'type' | 'slots' | 'fields' | 'deadline'
  >
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  writeDemoState({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === taskId ? { ...t, ...patch, updatedAt: now } : t
    )
  });
}

export async function demoUnlockOrReassignTask(
  taskId: string,
  newAssigneeUid: string | null,
  clearSubmissions: boolean
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  const targetTask = state.tasks.find((t) => t.id === taskId);
  if (!targetTask) throw new Error('Không tìm thấy nhiệm vụ.');

  const newAssignee = newAssigneeUid
    ? state.users.find((u) => u.uid === newAssigneeUid) || null
    : null;
  if (newAssigneeUid && !newAssignee) {
    throw new Error('Không tìm thấy thành viên được chọn.');
  }

  const oldAssigneeUid = targetTask.claimedBy;
  const prevTaskOfNewAssignee = newAssignee?.claimedTaskId || null;

  const nextUsers = state.users.map((u) => {
    if (u.uid === oldAssigneeUid && u.uid !== newAssigneeUid) {
      return { ...u, claimedTaskId: null, updatedAt: now };
    }
    if (u.uid === newAssigneeUid) {
      return { ...u, claimedTaskId: taskId, updatedAt: now };
    }
    return u;
  });

  const nextTasks = state.tasks.map((t) => {
    if (
      prevTaskOfNewAssignee &&
      t.id === prevTaskOfNewAssignee &&
      t.id !== taskId
    ) {
      return {
        ...t,
        claimedBy: null,
        claimedByName: null,
        claimedAt: null,
        status: 'available' as TaskStatus,
        updatedAt: now
      };
    }
    if (t.id === taskId) {
      return {
        ...t,
        claimedBy: newAssignee ? newAssignee.uid : null,
        claimedByName: newAssignee ? newAssignee.name : null,
        claimedAt: newAssignee ? now : null,
        status: (newAssignee ? 'in_progress' : 'available') as TaskStatus,
        submissions: clearSubmissions
          ? { images: {}, texts: {}, links: [] }
          : t.submissions,
        updatedAt: now
      };
    }
    return t;
  });

  writeDemoState({
    ...state,
    users: nextUsers,
    tasks: nextTasks
  });
}

export async function demoAddFeedback(
  taskId: string,
  author: UserProfile,
  message: string,
  isRevisionRequest: boolean
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  const existing = state.feedbacksByTask[taskId] || [];
  const nextItem: FeedbackItem = {
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    taskId,
    authorId: author.uid,
    authorName: author.name,
    authorAvatarUrl: author.avatarUrl || '',
    authorRole: author.role,
    message: message.trim(),
    isRevisionRequest: author.role === 'admin' ? isRevisionRequest : false,
    resolved: false,
    resolvedBy: null,
    resolvedByName: null,
    resolvedAt: null,
    createdAt: now
  };

  writeDemoState({
    ...state,
    feedbacksByTask: {
      ...state.feedbacksByTask,
      [taskId]: [...existing, nextItem]
    },
    tasks: state.tasks.map((t) =>
      t.id === taskId && author.role === 'admin' && isRevisionRequest
        ? { ...t, status: 'needs_revision', updatedAt: now }
        : t
    )
  });
}

export async function demoResolveFeedback(
  taskId: string,
  feedbackId: string,
  resolver: UserProfile
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  const existing = state.feedbacksByTask[taskId] || [];
  writeDemoState({
    ...state,
    feedbacksByTask: {
      ...state.feedbacksByTask,
      [taskId]: existing.map((item) =>
        item.id === feedbackId
          ? {
              ...item,
              resolved: true,
              resolvedBy: resolver.uid,
              resolvedByName: resolver.name,
              resolvedAt: now
            }
          : item
      )
    }
  });
}

export async function demoUpdateProfile(
  uid: string,
  patch: Pick<UserProfile, 'name' | 'mssv' | 'phone' | 'avatarUrl'>,
  claimedTaskId: string | null
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  writeDemoState({
    ...state,
    users: state.users.map((u) =>
      u.uid === uid ? { ...u, ...patch, updatedAt: now } : u
    ),
    tasks: state.tasks.map((t) =>
      claimedTaskId && t.id === claimedTaskId && t.claimedBy === uid
        ? { ...t, claimedByName: patch.name, updatedAt: now }
        : t
    )
  });
}

export async function demoUpdateMemberScoring(
  uid: string,
  patch: { basePoints?: number; bonusPoints?: number; role?: UserRole }
): Promise<void> {
  const state = readDemoState();
  const now = new Date().toISOString();
  writeDemoState({
    ...state,
    users: state.users.map((u) =>
      u.uid === uid ? { ...u, ...patch, updatedAt: now } : u
    )
  });
}

export async function demoUpdateScoringSettings(
  settings: ScoringSettings
): Promise<void> {
  const state = readDemoState();
  writeDemoState({
    ...state,
    scoring: settings
  });
}

export function demoUploadImage(
  storagePath: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<{ url: string; storagePath: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          onProgress(100);
          resolve({ url: String(reader.result || ''), storagePath });
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        let pct = 20;
        onProgress(pct);
        const timer = window.setInterval(() => {
          pct += 30;
          if (pct >= 100) {
            window.clearInterval(timer);
            onProgress(100);
            resolve({ url: compressed, storagePath });
          } else {
            onProgress(pct);
          }
        }, 70);
      };
      img.onerror = () => reject(new Error('Không thể đọc định dạng ảnh đã chọn.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Lỗi đọc tệp ảnh từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

export async function demoCreateMemberAccount(params: {
  name: string;
  email: string;
  password: string;
  mssv: string;
  phone: string;
  role: UserRole;
  basePoints: number;
}): Promise<UserProfile> {
  const state = readDemoState();
  const normalized = params.email.trim().toLowerCase();
  if (state.users.some((u) => u.email.toLowerCase() === normalized)) {
    throw new Error('Email này đã tồn tại trong nhóm.');
  }
  const now = new Date().toISOString();
  const created: UserProfile = {
    uid: `user-${Date.now()}`,
    name: params.name.trim(),
    email: params.email.trim(),
    mssv: params.mssv.trim(),
    phone: params.phone.trim(),
    avatarUrl: '',
    role: params.role,
    claimedTaskId: null,
    bonusPoints: 0,
    basePoints: params.basePoints,
    createdAt: now,
    updatedAt: now
  };
  writeDemoState({
    ...state,
    users: [...state.users, created],
    passwords: {
      ...state.passwords,
      [normalized]: params.password
    }
  });
  return created;
}

export function demoResetSeed(): void {
  const initial = buildInitialDemoState();
  writeDemoState(initial);
}
