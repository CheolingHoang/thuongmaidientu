import {
  AdminMemberUpdatePatch,
  FeedbackItem,
  PortalSurface,
  PortalTask,
  ScoringSettings,
  SiteContentOverrides,
  TaskStatus,
  TaskSubmissions,
  UserProfile,
  UserRole
} from '../types/portal';

interface CloudPayload {
  ok: boolean;
  error?: string;
  users: UserProfile[];
  tasks: PortalTask[];
  feedbacksByTask: Record<string, FeedbackItem[]>;
  scoring: ScoringSettings;
  siteContent?: SiteContentOverrides;
  currentUser: UserProfile | null;
  token?: string;
  user?: UserProfile;
  created?: UserProfile;
  createdAccounts?: number;
  skippedAccounts?: number;
  seededTasks?: number;
}

const TOKEN_KEY_PREFIX = 'nutifood_cloud_token_v1_';

let cachedState: CloudPayload | null = null;
const subscribers = new Set<(data: CloudPayload) => void>();

function getTokenStorageKey(surface: PortalSurface): string {
  return `${TOKEN_KEY_PREFIX}${surface}`;
}

export function getCloudSessionToken(surface: PortalSurface): string | null {
  try {
    return localStorage.getItem(getTokenStorageKey(surface));
  } catch {
    return null;
  }
}

export function setCloudSessionToken(surface: PortalSurface, token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(getTokenStorageKey(surface), token);
    } else {
      localStorage.removeItem(getTokenStorageKey(surface));
    }
  } catch {
    return;
  }
}

function broadcastSnapshot(data: CloudPayload) {
  cachedState = data;
  for (const listener of subscribers) {
    listener(data);
  }
}

export async function probeCloudApi(): Promise<boolean> {
  try {
    const resp = await fetch('/api/portal', { cache: 'no-store' });
    if (!resp.ok) return false;
    const contentType = resp.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return false;
    const data = (await resp.json()) as CloudPayload;
    if (data && data.ok && Array.isArray(data.tasks)) {
      cachedState = data;
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function callPortalPost(
  surface: PortalSurface,
  payload: Record<string, unknown>
): Promise<CloudPayload> {
  const token = getCloudSessionToken(surface);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const resp = await fetch('/api/portal', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  const data = (await resp.json()) as CloudPayload;
  if (!resp.ok || !data.ok) {
    throw new Error(data.error || 'Không thể kết nối máy chủ.');
  }
  broadcastSnapshot(data);
  return data;
}

export async function cloudSignIn(
  surface: PortalSurface,
  email: string,
  password: string
): Promise<UserProfile> {
  const data = await callPortalPost(surface, {
    action: 'login',
    email,
    password,
    expectedRole: surface
  });
  if (data.token) {
    setCloudSessionToken(surface, data.token);
  }
  if (!data.user) {
    throw new Error('Không nhận được thông tin tài khoản.');
  }
  return data.user;
}

export async function cloudSignOut(surface: PortalSurface): Promise<void> {
  setCloudSessionToken(surface, null);
}

export function subscribeCloudData(
  surface: PortalSurface,
  callbacks: {
    onUsers: (users: UserProfile[]) => void;
    onTasks: (tasks: PortalTask[]) => void;
    onFeedbacks: (taskId: string, list: FeedbackItem[]) => void;
    onScoring: (settings: ScoringSettings) => void;
    onSiteContent?: (content: SiteContentOverrides) => void;
    onError: (err: Error) => void;
  }
): () => void {
  const applyPayload = (data: CloudPayload) => {
    callbacks.onUsers(data.users || []);
    callbacks.onTasks(data.tasks || []);
    callbacks.onScoring(data.scoring);
    callbacks.onSiteContent?.(data.siteContent || {});
    for (const task of data.tasks || []) {
      callbacks.onFeedbacks(task.id, data.feedbacksByTask[task.id] || []);
    }
  };

  if (cachedState) {
    applyPayload(cachedState);
  }

  const listener = (data: CloudPayload) => applyPayload(data);
  subscribers.add(listener);

  let cancelled = false;
  const fetchLatest = async () => {
    try {
      const token = getCloudSessionToken(surface);
      const headers: Record<string, string> = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const resp = await fetch('/api/portal', { headers, cache: 'no-store' });
      if (!resp.ok) {
        throw new Error('Không thể tải dữ liệu mới nhất.');
      }
      const data = (await resp.json()) as CloudPayload;
      if (!cancelled && data.ok) {
        broadcastSnapshot(data);
      }
    } catch (err) {
      if (!cancelled && err instanceof Error) {
        callbacks.onError(err);
      }
    }
  };

  void fetchLatest();
  const intervalId = window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void fetchLatest();
    }
  }, 60000);

  const onVisible = () => {
    if (document.visibilityState === 'visible') {
      void fetchLatest();
    }
  };
  document.addEventListener('visibilitychange', onVisible);

  return () => {
    cancelled = true;
    subscribers.delete(listener);
    window.clearInterval(intervalId);
    document.removeEventListener('visibilitychange', onVisible);
  };
}

export async function cloudGetSessionUid(surface: PortalSurface): Promise<string | null> {
  const token = getCloudSessionToken(surface);
  if (!token) return null;
  try {
    const resp = await fetch('/api/portal', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as CloudPayload;
    if (data.ok) {
      broadcastSnapshot(data);
      if (data.currentUser) {
        return data.currentUser.uid;
      }
    }
    setCloudSessionToken(surface, null);
    return null;
  } catch {
    return null;
  }
}

export async function cloudClaimTask(
  surface: PortalSurface,
  taskId: string
): Promise<void> {
  await callPortalPost(surface, { action: 'claim_task', taskId });
}

export async function cloudSaveTaskSubmissions(
  surface: PortalSurface,
  taskId: string,
  submissions: TaskSubmissions,
  status: TaskStatus
): Promise<void> {
  await callPortalPost(surface, {
    action: 'save_submissions',
    taskId,
    submissions,
    status
  });
}

export async function cloudUpdateTaskStatus(
  surface: PortalSurface,
  taskId: string,
  status: TaskStatus
): Promise<void> {
  await callPortalPost(surface, { action: 'update_status', taskId, status });
}

export async function cloudUpdateTaskMeta(
  surface: PortalSurface,
  taskId: string,
  patch: Pick<
    PortalTask,
    'title' | 'description' | 'type' | 'slots' | 'fields' | 'deadline'
  >
): Promise<void> {
  await callPortalPost(surface, { action: 'update_task_meta', taskId, patch });
}

export async function cloudUnlockOrReassignTask(
  surface: PortalSurface,
  taskId: string,
  newAssigneeUid: string | null,
  clearSubmissions: boolean
): Promise<void> {
  await callPortalPost(surface, {
    action: 'unlock_reassign',
    taskId,
    newAssigneeUid,
    clearSubmissions
  });
}

export async function cloudAddFeedback(
  surface: PortalSurface,
  taskId: string,
  message: string,
  isRevisionRequest: boolean
): Promise<void> {
  await callPortalPost(surface, {
    action: 'add_feedback',
    taskId,
    message,
    isRevisionRequest
  });
}

export async function cloudResolveFeedback(
  surface: PortalSurface,
  taskId: string,
  feedbackId: string
): Promise<void> {
  await callPortalPost(surface, {
    action: 'resolve_feedback',
    taskId,
    feedbackId
  });
}

export async function cloudUpdateProfile(
  surface: PortalSurface,
  uid: string,
  patch: Pick<UserProfile, 'name' | 'mssv' | 'phone' | 'avatarUrl'>
): Promise<void> {
  await callPortalPost(surface, { action: 'update_profile', uid, patch });
}

export async function cloudUpdateMemberScoring(
  surface: PortalSurface,
  uid: string,
  patch: { basePoints?: number; bonusPoints?: number; role?: UserRole }
): Promise<void> {
  await callPortalPost(surface, { action: 'update_scoring', uid, patch });
}

export async function cloudUpdateScoringSettings(
  surface: PortalSurface,
  settings: ScoringSettings
): Promise<void> {
  await callPortalPost(surface, { action: 'update_weights', settings });
}

export async function cloudCreateMemberAccount(
  surface: PortalSurface,
  params: {
    name: string;
    email: string;
    password: string;
    mssv: string;
    phone: string;
    role: UserRole;
    basePoints: number;
  }
): Promise<UserProfile> {
  const data = await callPortalPost(surface, { action: 'create_member', params });
  if (!data.created) {
    throw new Error('Không thể tạo thành viên.');
  }
  return data.created;
}

export async function cloudUpdateMemberAccount(
  surface: PortalSurface,
  uid: string,
  patch: AdminMemberUpdatePatch
): Promise<void> {
  await callPortalPost(surface, { action: 'update_member', uid, patch });
}

export async function cloudDeleteMemberAccount(
  surface: PortalSurface,
  uid: string
): Promise<void> {
  await callPortalPost(surface, { action: 'delete_member', uid });
}

export async function cloudUpdateSiteContent(
  surface: PortalSurface,
  siteContent: SiteContentOverrides | null
): Promise<void> {
  await callPortalPost(surface, { action: 'update_site_content', siteContent });
}

export async function cloudFetchPublicUsers(): Promise<UserProfile[]> {
  try {
    const resp = await fetch('/api/portal', { cache: 'no-store' });
    if (!resp.ok) return [];
    const data = (await resp.json()) as CloudPayload;
    if (data && data.ok && Array.isArray(data.users)) {
      return data.users;
    }
    return [];
  } catch {
    return [];
  }
}

export async function cloudSeedFullTeamAndTasks(
  surface: PortalSurface
): Promise<{ createdAccounts: number; skippedAccounts: number; seededTasks: number }> {
  const data = await callPortalPost(surface, { action: 'reset_seed', mode: 'sync' });
  return {
    createdAccounts: data.createdAccounts || 0,
    skippedAccounts: data.skippedAccounts || 0,
    seededTasks: data.seededTasks || 0
  };
}

function compressImageForUpload(file: File): Promise<File> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1920;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        if (scale === 1 && file.size <= 1.5 * 1024 * 1024) {
          resolve(file);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }
            const nextName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
            resolve(new File([blob], nextName, { type: 'image/jpeg' }));
          },
          'image/jpeg',
          0.86
        );
      };
      img.onerror = () => resolve(file);
      img.src = String(reader.result || '');
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export async function cloudUploadImage(
  surface: PortalSurface,
  storagePath: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<{ url: string; storagePath: string }> {
  onProgress(20);
  const optimizedFile = await compressImageForUpload(file);
  onProgress(55);

  const token = getCloudSessionToken(surface);
  const form = new FormData();
  form.append('file', optimizedFile);
  form.append('path', storagePath);

  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const resp = await fetch('/api/upload', {
    method: 'POST',
    headers,
    body: form
  });
  const data = (await resp.json()) as {
    ok?: boolean;
    error?: string;
    url?: string;
    storagePath?: string;
  };
  if (!resp.ok || !data.ok || !data.url) {
    throw new Error(data.error || 'Chưa tải ảnh lên được lúc này.');
  }
  onProgress(100);
  return {
    url: data.url,
    storagePath: data.storagePath || data.url
  };
}
