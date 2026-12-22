import { isFirebaseConfigured } from '../lib/firebase';
import {
  AdminMemberUpdatePatch,
  BackendMode,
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
import { getPortalSurface } from '../utils/routing';
import {
  cloudAddFeedback,
  cloudClaimTask,
  cloudCreateMemberAccount,
  cloudDeleteMemberAccount,
  cloudFetchPublicUsers,
  cloudGetSessionUid,
  cloudResolveFeedback,
  cloudSaveTaskSubmissions,
  cloudSeedFullTeamAndTasks,
  cloudSignIn,
  cloudSignOut,
  cloudUnlockOrReassignTask,
  cloudUpdateMemberAccount,
  cloudUpdateMemberScoring,
  cloudUpdateProfile,
  cloudUpdateScoringSettings,
  cloudUpdateSiteContent,
  cloudUpdateTaskMeta,
  cloudUpdateTaskStatus,
  cloudUploadImage,
  probeCloudApi,
  subscribeCloudData
} from './cloudApiBackend';
import {
  firebaseAddFeedback,
  firebaseClaimTask,
  firebaseCreateMemberAccount,
  firebaseDeleteMemberAccount,
  firebaseDeleteStorageFile,
  firebaseResolveFeedback,
  firebaseSaveTaskSubmissions,
  firebaseSeedFullTeamAndTasks,
  firebaseSignIn,
  firebaseSignOut,
  firebaseUnlockOrReassignTask,
  firebaseUpdateMemberAccount,
  firebaseUpdateMemberScoring,
  firebaseUpdateProfile,
  firebaseUpdateScoringSettings,
  firebaseUpdateSiteContent,
  firebaseUpdateTaskMeta,
  firebaseUpdateTaskStatus,
  firebaseUploadImage,
  subscribeFirebaseAuth,
  subscribeFirebasePortalData
} from './firebaseBackend';
import {
  demoAddFeedback,
  demoClaimTask,
  demoCreateMemberAccount,
  demoDeleteMemberAccount,
  demoGetUsers,
  demoResetSeed,
  demoResolveFeedback,
  demoSaveTaskSubmissions,
  demoSignIn,
  demoSignOut,
  demoUnlockOrReassignTask,
  demoUpdateMemberAccount,
  demoUpdateMemberScoring,
  demoUpdateProfile,
  demoUpdateScoringSettings,
  demoUpdateSiteContent,
  demoUpdateTaskMeta,
  demoUpdateTaskStatus,
  demoUploadImage,
  getDemoSessionUid,
  setDemoSessionUid,
  subscribeDemoData
} from './localSandboxBackend';

export async function resolveBackendMode(): Promise<BackendMode> {
  if (isFirebaseConfigured) {
    return 'firebase';
  }
  const hasCloudApi = await probeCloudApi();
  return hasCloudApi ? 'cloud' : 'demo';
}

export function getInitialBackendMode(): BackendMode {
  return isFirebaseConfigured ? 'firebase' : 'demo';
}

export function subscribePortalAuth(
  mode: BackendMode,
  onUidChange: (uid: string | null) => void,
  surface: PortalSurface = getPortalSurface()
): () => void {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return subscribeFirebaseAuth(onUidChange);
  }
  if (mode === 'cloud') {
    let active = true;
    void cloudGetSessionUid(surface).then((uid) => {
      if (active) onUidChange(uid);
    });
    return () => {
      active = false;
    };
  }
  onUidChange(getDemoSessionUid());
  return () => {};
}

export function subscribePortalCollections(
  mode: BackendMode,
  callbacks: {
    onUsers: (users: UserProfile[]) => void;
    onTasks: (tasks: PortalTask[]) => void;
    onFeedbacks: (taskId: string, list: FeedbackItem[]) => void;
    onScoring: (settings: ScoringSettings) => void;
    onSiteContent?: (content: SiteContentOverrides) => void;
    onError: (err: Error) => void;
  },
  surface: PortalSurface = getPortalSurface()
): () => void {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return subscribeFirebasePortalData(callbacks);
  }
  if (mode === 'cloud') {
    return subscribeCloudData(surface, callbacks);
  }
  return subscribeDemoData(callbacks);
}

export async function signInPortal(
  mode: BackendMode,
  email: string,
  password: string,
  surface: PortalSurface = getPortalSurface()
): Promise<UserProfile> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    const profile = await firebaseSignIn(email, password);
    if (surface === 'member' && profile.role === 'admin') {
      await firebaseSignOut();
      throw new Error('Tài khoản Nhóm trưởng vui lòng đăng nhập tại trang Quản trị riêng.');
    }
    if (surface === 'admin' && profile.role !== 'admin') {
      await firebaseSignOut();
      throw new Error('Trang này chỉ dành cho Nhóm trưởng. Thành viên vui lòng đăng nhập ở Trang Thành viên.');
    }
    return profile;
  }
  if (mode === 'cloud') {
    return cloudSignIn(surface, email, password);
  }
  const profile = await demoSignIn(email, password);
  if (surface === 'member' && profile.role === 'admin') {
    await demoSignOut();
    throw new Error('Tài khoản Nhóm trưởng vui lòng đăng nhập tại trang Quản trị riêng.');
  }
  if (surface === 'admin' && profile.role !== 'admin') {
    await demoSignOut();
    throw new Error('Trang này chỉ dành cho Nhóm trưởng. Thành viên vui lòng đăng nhập ở Trang Thành viên.');
  }
  return profile;
}

export async function signOutPortal(
  mode: BackendMode,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseSignOut();
  }
  if (mode === 'cloud') {
    return cloudSignOut(surface);
  }
  return demoSignOut();
}

export function enterQuickDemoAsUid(uid: string): void {
  setDemoSessionUid(uid);
}

export async function claimPortalTask(
  mode: BackendMode,
  taskId: string,
  user: UserProfile,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseClaimTask(taskId, user);
  }
  if (mode === 'cloud') {
    return cloudClaimTask(surface, taskId);
  }
  return demoClaimTask(taskId, user);
}

export async function saveTaskSubmissions(
  mode: BackendMode,
  taskId: string,
  submissions: TaskSubmissions,
  status: TaskStatus,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseSaveTaskSubmissions(taskId, submissions, status);
  }
  if (mode === 'cloud') {
    return cloudSaveTaskSubmissions(surface, taskId, submissions, status);
  }
  return demoSaveTaskSubmissions(taskId, submissions, status);
}

export async function updateTaskStatus(
  mode: BackendMode,
  taskId: string,
  status: TaskStatus,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateTaskStatus(taskId, status);
  }
  if (mode === 'cloud') {
    return cloudUpdateTaskStatus(surface, taskId, status);
  }
  return demoUpdateTaskStatus(taskId, status);
}

export async function updateTaskMeta(
  mode: BackendMode,
  taskId: string,
  patch: Pick<
    PortalTask,
    'title' | 'description' | 'type' | 'slots' | 'fields' | 'deadline'
  >,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateTaskMeta(taskId, patch);
  }
  if (mode === 'cloud') {
    return cloudUpdateTaskMeta(surface, taskId, patch);
  }
  return demoUpdateTaskMeta(taskId, patch);
}

export async function unlockOrReassignTask(
  mode: BackendMode,
  taskId: string,
  newAssigneeUid: string | null,
  clearSubmissions: boolean,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUnlockOrReassignTask(taskId, newAssigneeUid, clearSubmissions);
  }
  if (mode === 'cloud') {
    return cloudUnlockOrReassignTask(surface, taskId, newAssigneeUid, clearSubmissions);
  }
  return demoUnlockOrReassignTask(taskId, newAssigneeUid, clearSubmissions);
}

export async function postTaskFeedback(
  mode: BackendMode,
  taskId: string,
  author: UserProfile,
  message: string,
  isRevisionRequest: boolean,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseAddFeedback(taskId, author, message, isRevisionRequest);
  }
  if (mode === 'cloud') {
    return cloudAddFeedback(surface, taskId, message, isRevisionRequest);
  }
  return demoAddFeedback(taskId, author, message, isRevisionRequest);
}

export async function resolveTaskFeedback(
  mode: BackendMode,
  taskId: string,
  feedbackId: string,
  resolver: UserProfile,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseResolveFeedback(taskId, feedbackId, resolver);
  }
  if (mode === 'cloud') {
    return cloudResolveFeedback(surface, taskId, feedbackId);
  }
  return demoResolveFeedback(taskId, feedbackId, resolver);
}

export async function updateMemberProfile(
  mode: BackendMode,
  uid: string,
  patch: Pick<UserProfile, 'name' | 'mssv' | 'phone' | 'avatarUrl'>,
  claimedTaskId: string | null,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateProfile(uid, patch, claimedTaskId);
  }
  if (mode === 'cloud') {
    return cloudUpdateProfile(surface, uid, patch);
  }
  return demoUpdateProfile(uid, patch, claimedTaskId);
}

export async function updateMemberScoring(
  mode: BackendMode,
  uid: string,
  patch: { basePoints?: number; bonusPoints?: number; role?: UserRole },
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateMemberScoring(uid, patch);
  }
  if (mode === 'cloud') {
    return cloudUpdateMemberScoring(surface, uid, patch);
  }
  return demoUpdateMemberScoring(uid, patch);
}

export async function updateScoringSettings(
  mode: BackendMode,
  settings: ScoringSettings,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateScoringSettings(settings);
  }
  if (mode === 'cloud') {
    return cloudUpdateScoringSettings(surface, settings);
  }
  return demoUpdateScoringSettings(settings);
}

export async function uploadPortalImage(
  mode: BackendMode,
  storagePath: string,
  file: File,
  onProgress: (percent: number) => void,
  surface: PortalSurface = getPortalSurface()
): Promise<{ url: string; storagePath: string }> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUploadImage(storagePath, file, onProgress);
  }
  if (mode === 'cloud') {
    return cloudUploadImage(surface, storagePath, file, onProgress);
  }
  return demoUploadImage(storagePath, file, onProgress);
}

export async function deletePortalStorageFile(
  mode: BackendMode,
  storagePath: string
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseDeleteStorageFile(storagePath);
  }
}

export async function createMemberAccount(
  mode: BackendMode,
  params: {
    name: string;
    email: string;
    password: string;
    mssv: string;
    phone: string;
    role: UserRole;
    basePoints: number;
  },
  surface: PortalSurface = getPortalSurface()
): Promise<UserProfile> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseCreateMemberAccount(params);
  }
  if (mode === 'cloud') {
    return cloudCreateMemberAccount(surface, params);
  }
  return demoCreateMemberAccount(params);
}

export async function updateMemberAccount(
  mode: BackendMode,
  uid: string,
  patch: AdminMemberUpdatePatch,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateMemberAccount(uid, patch);
  }
  if (mode === 'cloud') {
    return cloudUpdateMemberAccount(surface, uid, patch);
  }
  return demoUpdateMemberAccount(uid, patch);
}

export async function deleteMemberAccount(
  mode: BackendMode,
  uid: string,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseDeleteMemberAccount(uid);
  }
  if (mode === 'cloud') {
    return cloudDeleteMemberAccount(surface, uid);
  }
  return demoDeleteMemberAccount(uid);
}

export async function updateSiteContent(
  mode: BackendMode,
  siteContent: SiteContentOverrides | null,
  surface: PortalSurface = getPortalSurface()
): Promise<void> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseUpdateSiteContent(siteContent);
  }
  if (mode === 'cloud') {
    return cloudUpdateSiteContent(surface, siteContent);
  }
  return demoUpdateSiteContent(siteContent);
}

export async function fetchPublicMemberDirectory(
  mode: BackendMode
): Promise<UserProfile[]> {
  if (mode === 'cloud') {
    return cloudFetchPublicUsers();
  }
  if (mode === 'demo') {
    return demoGetUsers();
  }
  return [];
}

export async function seedFullTeamAndTasks(
  mode: BackendMode,
  params: { adminEmail: string; adminPassword: string },
  surface: PortalSurface = getPortalSurface()
): Promise<{ createdAccounts: number; skippedAccounts: number; seededTasks: number }> {
  if (mode === 'firebase' && isFirebaseConfigured) {
    return firebaseSeedFullTeamAndTasks(params);
  }
  if (mode === 'cloud') {
    return cloudSeedFullTeamAndTasks(surface);
  }
  demoResetSeed();
  return { createdAccounts: 10, skippedAccounts: 0, seededTasks: 9 };
}
