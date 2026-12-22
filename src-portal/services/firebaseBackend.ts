import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  runTransaction,
  setDoc,
  updateDoc,
  writeBatch
} from 'firebase/firestore';
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable
} from 'firebase/storage';
import { auth, db, getSecondaryAuth, storage } from '../lib/firebase';
import {
  AdminMemberUpdatePatch,
  FeedbackItem,
  MemberContributionBreakdown,
  PortalTask,
  ScoringSettings,
  SiteContentOverrides,
  TaskStatus,
  TaskSubmissions,
  UserProfile,
  UserRole
} from '../types/portal';
import { stripUndefined } from '../utils/formatters';
import { calculateTeamContributions } from '../utils/scoring';
import {
  createInitialTasks,
  DEFAULT_SCORING_SETTINGS,
  PRESET_TEAM_ACCOUNTS
} from '../utils/seedData';

function assertFirebase() {
  if (!auth || !db || !storage) {
    throw new Error('Firebase chưa được cấu hình. Vui lòng kiểm tra biến môi trường .env.');
  }
  return { auth, db, storage };
}

function normalizeTaskDoc(id: string, raw: Record<string, unknown>): PortalTask {
  const rawSubs = (raw.submissions as Record<string, unknown>) || {};
  return {
    id,
    order: Number(raw.order || 0),
    title: String(raw.title || ''),
    description: String(raw.description || ''),
    type: (raw.type as PortalTask['type']) || 'content',
    slots: Array.isArray(raw.slots) ? (raw.slots as PortalTask['slots']) : [],
    fields: Array.isArray(raw.fields) ? (raw.fields as PortalTask['fields']) : [],
    status: (raw.status as TaskStatus) || 'available',
    claimedBy: raw.claimedBy ? String(raw.claimedBy) : null,
    claimedByName: raw.claimedByName ? String(raw.claimedByName) : null,
    claimedAt: raw.claimedAt ? String(raw.claimedAt) : null,
    deadline: raw.deadline ? String(raw.deadline) : '',
    submissions: {
      images: (rawSubs.images as TaskSubmissions['images']) || {},
      texts: (rawSubs.texts as TaskSubmissions['texts']) || {},
      links: Array.isArray(rawSubs.links) ? (rawSubs.links as string[]) : []
    },
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : new Date().toISOString()
  };
}

function normalizeUserDoc(uid: string, raw: Record<string, unknown>): UserProfile {
  return {
    uid,
    name: String(raw.name || 'Thành viên'),
    email: String(raw.email || ''),
    mssv: String(raw.mssv || ''),
    phone: String(raw.phone || ''),
    avatarUrl: String(raw.avatarUrl || ''),
    role: raw.role === 'admin' ? 'admin' : 'member',
    claimedTaskId: raw.claimedTaskId ? String(raw.claimedTaskId) : null,
    bonusPoints: Number(raw.bonusPoints || 0),
    basePoints: Number(raw.basePoints || 0),
    createdAt: raw.createdAt ? String(raw.createdAt) : new Date().toISOString(),
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : new Date().toISOString()
  };
}

export async function firebaseSignIn(email: string, password: string): Promise<UserProfile> {
  const { auth: fbAuth, db: fbDb } = assertFirebase();
  const credential = await signInWithEmailAndPassword(fbAuth, email.trim(), password);
  const userRef = doc(fbDb, 'users', credential.user.uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    return normalizeUserDoc(credential.user.uid, snap.data() as Record<string, unknown>);
  }

  const preset = PRESET_TEAM_ACCOUNTS.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase()
  );
  const now = new Date().toISOString();

  if (preset && preset.role === 'admin') {
    const bootstrapRef = doc(fbDb, 'settings', 'bootstrap');
    const bootstrapSnap = await getDoc(bootstrapRef);
    const adminProfile: UserProfile = {
      uid: credential.user.uid,
      name: preset.name,
      email: preset.email,
      mssv: preset.mssv,
      phone: preset.phone,
      avatarUrl: '',
      role: 'admin',
      claimedTaskId: null,
      bonusPoints: 0,
      basePoints: preset.basePoints,
      createdAt: now,
      updatedAt: now
    };
    if (!bootstrapSnap.exists()) {
      const batch = writeBatch(fbDb);
      batch.set(bootstrapRef, { adminUid: credential.user.uid, createdAt: now });
      batch.set(userRef, stripUndefined(adminProfile));
      batch.set(doc(fbDb, 'settings', 'scoring'), stripUndefined(DEFAULT_SCORING_SETTINGS));
      for (const task of createInitialTasks(now)) {
        batch.set(doc(fbDb, 'tasks', task.id), stripUndefined(task));
      }
      await batch.commit();
      return adminProfile;
    }
  }

  const fallbackProfile: UserProfile = {
    uid: credential.user.uid,
    name: preset?.name || credential.user.displayName || email.split('@')[0],
    email: credential.user.email || email.trim(),
    mssv: preset?.mssv || '2500XXXX',
    phone: preset?.phone || '',
    avatarUrl: '',
    role: 'member',
    claimedTaskId: null,
    bonusPoints: 0,
    basePoints: 0,
    createdAt: now,
    updatedAt: now
  };
  await setDoc(userRef, stripUndefined(fallbackProfile));
  return fallbackProfile;
}

export async function firebaseSignOut(): Promise<void> {
  const { auth: fbAuth } = assertFirebase();
  await signOut(fbAuth);
}

export function subscribeFirebaseAuth(
  onUserUid: (uid: string | null) => void
): () => void {
  const { auth: fbAuth } = assertFirebase();
  return onAuthStateChanged(fbAuth, (user) => {
    onUserUid(user ? user.uid : null);
  });
}

export function subscribeFirebasePortalData(
  callbacks: {
    onUsers: (users: UserProfile[]) => void;
    onTasks: (tasks: PortalTask[]) => void;
    onFeedbacks: (taskId: string, list: FeedbackItem[]) => void;
    onScoring: (settings: ScoringSettings) => void;
    onSiteContent?: (content: SiteContentOverrides) => void;
    onError: (err: Error) => void;
  }
): () => void {
  const { db: fbDb } = assertFirebase();
  const unsubscribers: Array<() => void> = [];
  const feedbackUnsubs = new Map<string, () => void>();

  unsubscribers.push(
    onSnapshot(
      collection(fbDb, 'users'),
      (snap) => {
        const list = snap.docs.map((item) =>
          normalizeUserDoc(item.id, item.data() as Record<string, unknown>)
        );
        callbacks.onUsers(list);
      },
      (err) => callbacks.onError(err)
    )
  );

  unsubscribers.push(
    onSnapshot(
      collection(fbDb, 'tasks'),
      (snap) => {
        const list = snap.docs
          .map((item) => normalizeTaskDoc(item.id, item.data() as Record<string, unknown>))
          .sort((a, b) => a.order - b.order);
        callbacks.onTasks(list);

        const activeIds = new Set(list.map((t) => t.id));
        for (const [taskId, unsub] of feedbackUnsubs.entries()) {
          if (!activeIds.has(taskId)) {
            unsub();
            feedbackUnsubs.delete(taskId);
          }
        }

        for (const task of list) {
          if (!feedbackUnsubs.has(task.id)) {
            const unsubFb = onSnapshot(
              collection(fbDb, 'tasks', task.id, 'feedbacks'),
              (fbSnap) => {
                const items = fbSnap.docs
                  .map((fbDoc) => {
                    const data = fbDoc.data() as Record<string, unknown>;
                    return {
                      id: fbDoc.id,
                      taskId: task.id,
                      authorId: String(data.authorId || ''),
                      authorName: String(data.authorName || ''),
                      authorAvatarUrl: String(data.authorAvatarUrl || ''),
                      authorRole: data.authorRole === 'admin' ? 'admin' : 'member',
                      message: String(data.message || ''),
                      isRevisionRequest: Boolean(data.isRevisionRequest),
                      resolved: Boolean(data.resolved),
                      resolvedBy: data.resolvedBy ? String(data.resolvedBy) : null,
                      resolvedByName: data.resolvedByName ? String(data.resolvedByName) : null,
                      resolvedAt: data.resolvedAt ? String(data.resolvedAt) : null,
                      createdAt: data.createdAt ? String(data.createdAt) : ''
                    } satisfies FeedbackItem;
                  })
                  .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
                callbacks.onFeedbacks(task.id, items);
              },
              (err) => callbacks.onError(err)
            );
            feedbackUnsubs.set(task.id, unsubFb);
          }
        }
      },
      (err) => callbacks.onError(err)
    )
  );

  unsubscribers.push(
    onSnapshot(
      doc(fbDb, 'settings', 'scoring'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Partial<ScoringSettings>;
          callbacks.onScoring({
            weights: {
              ...DEFAULT_SCORING_SETTINGS.weights,
              ...(data.weights || {})
            }
          });
        } else {
          callbacks.onScoring(DEFAULT_SCORING_SETTINGS);
        }
      },
      (err) => callbacks.onError(err)
    )
  );

  if (callbacks.onSiteContent) {
    unsubscribers.push(
      onSnapshot(
        doc(fbDb, 'settings', 'siteContent'),
        (snap) => {
          callbacks.onSiteContent?.(
            snap.exists() ? (snap.data() as SiteContentOverrides) : {}
          );
        },
        () => {
          // Keep existing content when siteContent rules or doc are not yet deployed
        }
      )
    );
  }

  return () => {
    for (const unsub of unsubscribers) unsub();
    for (const unsub of feedbackUnsubs.values()) unsub();
    feedbackUnsubs.clear();
  };
}

export async function firebaseClaimTask(
  taskId: string,
  user: UserProfile
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const taskRef = doc(fbDb, 'tasks', taskId);
  const userRef = doc(fbDb, 'users', user.uid);
  const now = new Date().toISOString();

  await runTransaction(fbDb, async (tx) => {
    const [taskSnap, userSnap] = await Promise.all([tx.get(taskRef), tx.get(userRef)]);
    if (!taskSnap.exists()) {
      throw new Error('Không tìm thấy nhiệm vụ này.');
    }
    if (!userSnap.exists()) {
      throw new Error('Không tìm thấy hồ sơ thành viên.');
    }
    const taskData = taskSnap.data() as Record<string, unknown>;
    const userData = userSnap.data() as Record<string, unknown>;

    if (userData.claimedTaskId) {
      throw new Error('Bạn đã nhận một nhiệm vụ khác rồi. Chỉ Admin mới có thể mở khóa.');
    }
    if (taskData.claimedBy !== null && taskData.claimedBy !== undefined) {
      throw new Error(
        `Nhiệm vụ đã được nhận bởi ${String(taskData.claimedByName || 'thành viên khác')}.`
      );
    }

    tx.update(taskRef, {
      claimedBy: user.uid,
      claimedByName: user.name,
      claimedAt: now,
      status: 'in_progress',
      updatedAt: now
    });
    tx.update(userRef, {
      claimedTaskId: taskId,
      updatedAt: now
    });
  });
}

export async function firebaseSaveTaskSubmissions(
  taskId: string,
  submissions: TaskSubmissions,
  status: TaskStatus
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const now = new Date().toISOString();
  await updateDoc(
    doc(fbDb, 'tasks', taskId),
    stripUndefined({
      submissions,
      status,
      updatedAt: now
    })
  );
}

export async function firebaseUpdateTaskStatus(
  taskId: string,
  status: TaskStatus
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  await updateDoc(doc(fbDb, 'tasks', taskId), {
    status,
    updatedAt: new Date().toISOString()
  });
}

export async function firebaseUpdateTaskMeta(
  taskId: string,
  patch: Pick<
    PortalTask,
    'title' | 'description' | 'type' | 'slots' | 'fields' | 'deadline'
  >
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  await updateDoc(
    doc(fbDb, 'tasks', taskId),
    stripUndefined({
      ...patch,
      updatedAt: new Date().toISOString()
    })
  );
}

export async function firebaseUnlockOrReassignTask(
  taskId: string,
  newAssigneeUid: string | null,
  clearSubmissions: boolean
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const now = new Date().toISOString();

  await runTransaction(fbDb, async (tx) => {
    const taskRef = doc(fbDb, 'tasks', taskId);
    const taskSnap = await tx.get(taskRef);
    if (!taskSnap.exists()) {
      throw new Error('Không tìm thấy nhiệm vụ.');
    }
    const taskData = taskSnap.data() as Record<string, unknown>;
    const oldAssigneeUid = taskData.claimedBy ? String(taskData.claimedBy) : null;

    let newAssigneeName: string | null = null;
    let prevTaskOfNewAssignee: string | null = null;

    if (newAssigneeUid) {
      const newUserSnap = await tx.get(doc(fbDb, 'users', newAssigneeUid));
      if (!newUserSnap.exists()) {
        throw new Error('Không tìm thấy thành viên được giao.');
      }
      const newUserData = newUserSnap.data() as Record<string, unknown>;
      newAssigneeName = String(newUserData.name || '');
      prevTaskOfNewAssignee = newUserData.claimedTaskId
        ? String(newUserData.claimedTaskId)
        : null;
    }

    if (oldAssigneeUid && oldAssigneeUid !== newAssigneeUid) {
      const oldUserRef = doc(fbDb, 'users', oldAssigneeUid);
      const oldUserSnap = await tx.get(oldUserRef);
      if (oldUserSnap.exists()) {
        tx.update(oldUserRef, { claimedTaskId: null, updatedAt: now });
      }
    }

    if (
      newAssigneeUid &&
      prevTaskOfNewAssignee &&
      prevTaskOfNewAssignee !== taskId
    ) {
      const prevTaskRef = doc(fbDb, 'tasks', prevTaskOfNewAssignee);
      const prevTaskSnap = await tx.get(prevTaskRef);
      if (prevTaskSnap.exists()) {
        tx.update(prevTaskRef, {
          claimedBy: null,
          claimedByName: null,
          claimedAt: null,
          status: 'available',
          updatedAt: now
        });
      }
    }

    if (newAssigneeUid) {
      tx.update(doc(fbDb, 'users', newAssigneeUid), {
        claimedTaskId: taskId,
        updatedAt: now
      });
    }

    const nextSubmissions = clearSubmissions
      ? { images: {}, texts: {}, links: [] }
      : (taskData.submissions as TaskSubmissions) || {
          images: {},
          texts: {},
          links: []
        };

    tx.update(taskRef, {
      claimedBy: newAssigneeUid,
      claimedByName: newAssigneeName,
      claimedAt: newAssigneeUid ? now : null,
      status: newAssigneeUid ? 'in_progress' : 'available',
      submissions: nextSubmissions,
      updatedAt: now
    });
  });
}

export async function firebaseAddFeedback(
  taskId: string,
  author: UserProfile,
  message: string,
  isRevisionRequest: boolean
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const now = new Date().toISOString();
  await addDoc(
    collection(fbDb, 'tasks', taskId, 'feedbacks'),
    stripUndefined({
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
    })
  );
  if (author.role === 'admin' && isRevisionRequest) {
    await updateDoc(doc(fbDb, 'tasks', taskId), {
      status: 'needs_revision',
      updatedAt: now
    });
  }
}

export async function firebaseResolveFeedback(
  taskId: string,
  feedbackId: string,
  resolver: UserProfile
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const now = new Date().toISOString();
  await updateDoc(doc(fbDb, 'tasks', taskId, 'feedbacks', feedbackId), {
    resolved: true,
    resolvedBy: resolver.uid,
    resolvedByName: resolver.name,
    resolvedAt: now
  });
}

export async function firebaseUpdateProfile(
  uid: string,
  patch: Pick<UserProfile, 'name' | 'mssv' | 'phone' | 'avatarUrl'>,
  claimedTaskId: string | null
): Promise<void> {
  const { db: fbDb, auth: fbAuth } = assertFirebase();
  const now = new Date().toISOString();
  await updateDoc(
    doc(fbDb, 'users', uid),
    stripUndefined({
      ...patch,
      updatedAt: now
    })
  );
  if (fbAuth.currentUser && fbAuth.currentUser.uid === uid) {
    await updateProfile(fbAuth.currentUser, {
      displayName: patch.name,
      photoURL: patch.avatarUrl || null
    });
  }
  if (claimedTaskId) {
    const taskSnap = await getDoc(doc(fbDb, 'tasks', claimedTaskId));
    if (taskSnap.exists() && taskSnap.data()?.claimedBy === uid) {
      await updateDoc(doc(fbDb, 'tasks', claimedTaskId), {
        claimedByName: patch.name,
        updatedAt: now
      });
    }
  }
}

export async function firebaseUpdateMemberScoring(
  uid: string,
  patch: { basePoints?: number; bonusPoints?: number; role?: UserRole }
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  await updateDoc(
    doc(fbDb, 'users', uid),
    stripUndefined({
      ...patch,
      updatedAt: new Date().toISOString()
    })
  );
}

export async function firebaseUpdateScoringSettings(
  settings: ScoringSettings
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  await setDoc(doc(fbDb, 'settings', 'scoring'), stripUndefined(settings));
}

export async function firebaseUpdateMemberAccount(
  uid: string,
  patch: AdminMemberUpdatePatch
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const nextName = patch.name.trim();
  if (!nextName) {
    throw new Error('Họ và tên không được để trống.');
  }
  const now = new Date().toISOString();
  const userRef = doc(fbDb, 'users', uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    throw new Error('Không tìm thấy tài khoản thành viên.');
  }
  const existingData = userSnap.data() as Record<string, unknown>;
  const claimedTaskId = existingData.claimedTaskId ? String(existingData.claimedTaskId) : null;

  await updateDoc(
    userRef,
    stripUndefined({
      name: nextName,
      mssv: patch.mssv.trim(),
      phone: patch.phone.trim(),
      role: patch.role === 'admin' ? 'admin' : 'member',
      basePoints: Math.max(0, Number(patch.basePoints) || 0),
      bonusPoints: Math.min(20, Math.max(0, Number(patch.bonusPoints) || 0)),
      updatedAt: now
    })
  );

  if (claimedTaskId) {
    const taskSnap = await getDoc(doc(fbDb, 'tasks', claimedTaskId));
    if (taskSnap.exists() && taskSnap.data()?.claimedBy === uid) {
      await updateDoc(doc(fbDb, 'tasks', claimedTaskId), {
        claimedByName: nextName,
        updatedAt: now
      });
    }
  }
}

export async function firebaseDeleteMemberAccount(uid: string): Promise<void> {
  const { db: fbDb, auth: fbAuth } = assertFirebase();
  if (fbAuth.currentUser?.uid === uid) {
    throw new Error('Không thể tự xóa tài khoản đang đăng nhập.');
  }
  const userRef = doc(fbDb, 'users', uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    throw new Error('Không tìm thấy tài khoản thành viên.');
  }
  const existingData = userSnap.data() as Record<string, unknown>;
  const claimedTaskId = existingData.claimedTaskId ? String(existingData.claimedTaskId) : null;
  const now = new Date().toISOString();

  if (claimedTaskId) {
    const taskRef = doc(fbDb, 'tasks', claimedTaskId);
    const taskSnap = await getDoc(taskRef);
    if (taskSnap.exists() && taskSnap.data()?.claimedBy === uid) {
      await updateDoc(taskRef, {
        claimedBy: null,
        claimedByName: null,
        claimedAt: null,
        status: 'available',
        updatedAt: now
      });
    }
  }
  await deleteDoc(userRef);
}

export async function firebaseUpdateSiteContent(
  siteContent: SiteContentOverrides | null
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const payload = siteContent
    ? { ...siteContent, updatedAt: new Date().toISOString() }
    : { updatedAt: new Date().toISOString() };
  await setDoc(doc(fbDb, 'settings', 'siteContent'), stripUndefined(payload));
}

export function firebaseUploadImage(
  storagePath: string,
  file: File,
  onProgress: (percent: number) => void
): Promise<{ url: string; storagePath: string }> {
  const { storage: fbStorage } = assertFirebase();
  const storageRef = ref(fbStorage, storagePath);
  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const pct =
          snapshot.totalBytes > 0
            ? Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
            : 0;
        onProgress(pct);
      },
      (err) => reject(err),
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        resolve({ url, storagePath });
      }
    );
  });
}

export async function firebaseDeleteStorageFile(storagePath: string): Promise<void> {
  if (!storagePath) return;
  const { storage: fbStorage } = assertFirebase();
  try {
    await deleteObject(ref(fbStorage, storagePath));
  } catch {
    return;
  }
}

export async function firebaseCreateMemberAccount(params: {
  name: string;
  email: string;
  password: string;
  mssv: string;
  phone: string;
  role: UserRole;
  basePoints: number;
}): Promise<UserProfile> {
  const { db: fbDb } = assertFirebase();
  const secondaryAuth = getSecondaryAuth();
  const now = new Date().toISOString();

  const credential = await createUserWithEmailAndPassword(
    secondaryAuth,
    params.email.trim(),
    params.password
  );
  await updateProfile(credential.user, { displayName: params.name.trim() });
  const profile: UserProfile = {
    uid: credential.user.uid,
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
  await setDoc(doc(fbDb, 'users', credential.user.uid), stripUndefined(profile));
  await signOut(secondaryAuth);
  return profile;
}

export async function firebaseSeedFullTeamAndTasks(params: {
  adminEmail: string;
  adminPassword: string;
}): Promise<{ createdAccounts: number; skippedAccounts: number; seededTasks: number }> {
  const { auth: fbAuth, db: fbDb } = assertFirebase();
  const now = new Date().toISOString();
  const adminPreset = PRESET_TEAM_ACCOUNTS[0];

  if (!fbAuth.currentUser) {
    try {
      await signInWithEmailAndPassword(fbAuth, params.adminEmail, params.adminPassword);
    } catch {
      await createUserWithEmailAndPassword(fbAuth, params.adminEmail, params.adminPassword);
    }
  }

  const currentUser = fbAuth.currentUser;
  if (!currentUser) {
    throw new Error('Không thể xác thực tài khoản Admin để khởi tạo dữ liệu.');
  }

  const bootstrapRef = doc(fbDb, 'settings', 'bootstrap');
  const bootstrapSnap = await getDoc(bootstrapRef);
  const existingTasksSnap = await getDocs(collection(fbDb, 'tasks'));
  const existingUsersSnap = await getDocs(collection(fbDb, 'users'));
  const existingEmails = new Set(
    existingUsersSnap.docs.map((item) =>
      String((item.data() as Record<string, unknown>).email || '').toLowerCase()
    )
  );

  const batch = writeBatch(fbDb);
  if (!bootstrapSnap.exists()) {
    batch.set(bootstrapRef, { adminUid: currentUser.uid, createdAt: now });
  }
  batch.set(doc(fbDb, 'users', currentUser.uid), {
    uid: currentUser.uid,
    name: adminPreset.name,
    email: params.adminEmail,
    mssv: adminPreset.mssv,
    phone: adminPreset.phone,
    avatarUrl: '',
    role: 'admin',
    claimedTaskId: null,
    bonusPoints: 0,
    basePoints: adminPreset.basePoints,
    createdAt: now,
    updatedAt: now
  });
  batch.set(doc(fbDb, 'settings', 'scoring'), stripUndefined(DEFAULT_SCORING_SETTINGS));

  let seededTasks = 0;
  if (existingTasksSnap.empty) {
    for (const task of createInitialTasks(now)) {
      batch.set(doc(fbDb, 'tasks', task.id), stripUndefined(task));
      seededTasks += 1;
    }
  }
  await batch.commit();

  const secondaryAuth = getSecondaryAuth();
  let createdAccounts = 1;
  let skippedAccounts = 0;

  for (const member of PRESET_TEAM_ACCOUNTS.slice(1)) {
    if (existingEmails.has(member.email.toLowerCase())) {
      skippedAccounts += 1;
      continue;
    }
    try {
      const cred = await createUserWithEmailAndPassword(
        secondaryAuth,
        member.email,
        member.password
      );
      await updateProfile(cred.user, { displayName: member.name });
      await setDoc(
        doc(fbDb, 'users', cred.user.uid),
        stripUndefined({
          uid: cred.user.uid,
          name: member.name,
          email: member.email,
          mssv: member.mssv,
          phone: member.phone,
          avatarUrl: '',
          role: 'member',
          claimedTaskId: null,
          bonusPoints: 0,
          basePoints: 0,
          createdAt: now,
          updatedAt: now
        })
      );
      createdAccounts += 1;
    } catch {
      skippedAccounts += 1;
    } finally {
      if (secondaryAuth.currentUser) {
        await signOut(secondaryAuth);
      }
    }
  }

  const [freshUsersSnap, freshTasksSnap] = await Promise.all([
    getDocs(collection(fbDb, 'users')),
    getDocs(collection(fbDb, 'tasks'))
  ]);
  const freshUsers = freshUsersSnap.docs.map((item) =>
    normalizeUserDoc(item.id, item.data() as Record<string, unknown>)
  );
  const freshTasks = freshTasksSnap.docs
    .map((item) => normalizeTaskDoc(item.id, item.data() as Record<string, unknown>))
    .sort((a, b) => a.order - b.order);
  const seededContributions = calculateTeamContributions(
    freshUsers,
    freshTasks,
    {},
    DEFAULT_SCORING_SETTINGS
  );
  await firebasePublishPublicTeamSummary(seededContributions, DEFAULT_SCORING_SETTINGS);

  return { createdAccounts, skippedAccounts, seededTasks };
}

export async function firebasePublishPublicTeamSummary(
  contributions: MemberContributionBreakdown[],
  scoringSettings: ScoringSettings
): Promise<void> {
  const { db: fbDb } = assertFirebase();
  const sanitized = contributions.map((item) => ({
    uid: item.uid,
    name: item.user.name,
    mssv: item.user.mssv,
    avatarUrl: item.user.avatarUrl || '',
    role: item.user.role,
    taskId: item.assignedTask ? item.assignedTask.id : null,
    taskOrder: item.assignedTask ? item.assignedTask.order : null,
    taskTitle: item.assignedTask ? item.assignedTask.title : null,
    taskDescription: item.assignedTask ? item.assignedTask.description : null,
    taskType: item.assignedTask ? item.assignedTask.type : null,
    taskStatus: item.assignedTask ? item.assignedTask.status : null,
    taskDeadline: item.assignedTask ? item.assignedTask.deadline : null,
    deliverableLabels: item.assignedTask
      ? [
          ...item.assignedTask.slots.map((s) => s.label),
          ...item.assignedTask.fields.map((f) => f.label)
        ]
      : [],
    completedDeliverables: item.completedDeliverables,
    totalDeliverables: item.totalDeliverables,
    baseCredit: item.baseCredit,
    taskClaimPoints: item.taskClaimPoints,
    submissionPoints: item.submissionPoints,
    approvalPoints: item.approvalPoints,
    feedbackReplyCount: item.feedbackReplyCount,
    feedbackPoints: item.feedbackPoints,
    resolvedRevisionCount: item.resolvedRevisionCount,
    revisionPoints: item.revisionPoints,
    bonusPoints: item.bonusPoints,
    totalPoints: item.totalPoints,
    percentage: Number(item.percentage.toFixed(2))
  }));

  const totalTeamPoints = sanitized.reduce((sum, m) => sum + m.totalPoints, 0);
  const w = scoringSettings.weights;

  await setDoc(doc(fbDb, 'public', 'teamSummary'), {
    weights: {
      taskClaimed: Number(w.taskClaimed) || 0,
      submissionItem: Number(w.submissionItem) || 0,
      taskApproved: Number(w.taskApproved) || 0,
      feedbackReply: Number(w.feedbackReply) || 0,
      revisionResolved: Number(w.revisionResolved) || 0
    },
    totalTeamPoints,
    memberCount: sanitized.length,
    membersJson: JSON.stringify(sanitized),
    updatedAt: new Date().toISOString()
  });
}
