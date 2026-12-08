export type UserRole = 'admin' | 'member';

export type TaskType = 'image' | 'content' | 'hybrid';

export type TaskStatus =
  | 'available'
  | 'in_progress'
  | 'submitted'
  | 'needs_revision'
  | 'approved';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  mssv: string;
  phone: string;
  avatarUrl: string;
  role: UserRole;
  claimedTaskId: string | null;
  bonusPoints: number;
  basePoints: number;
  createdAt: string;
  updatedAt: string;
}

export interface TaskSlot {
  id: string;
  label: string;
  required: boolean;
  hint: string;
}

export interface TaskField {
  id: string;
  label: string;
  placeholder: string;
  required: boolean;
}

export interface SubmittedImage {
  url: string;
  storagePath: string;
  externalUrl: string;
  caption: string;
  fileName: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface TaskSubmissions {
  images: Record<string, SubmittedImage>;
  texts: Record<string, string>;
  links: string[];
}

export interface PortalTask {
  id: string;
  order: number;
  title: string;
  description: string;
  type: TaskType;
  slots: TaskSlot[];
  fields: TaskField[];
  status: TaskStatus;
  claimedBy: string | null;
  claimedByName: string | null;
  claimedAt: string | null;
  deadline: string;
  submissions: TaskSubmissions;
  updatedAt: string;
}

export interface FeedbackItem {
  id: string;
  taskId: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string;
  authorRole: UserRole;
  message: string;
  isRevisionRequest: boolean;
  resolved: boolean;
  resolvedBy: string | null;
  resolvedByName: string | null;
  resolvedAt: string | null;
  createdAt: string;
}

export interface ScoringWeights {
  taskClaimed: number;
  submissionItem: number;
  taskApproved: number;
  feedbackReply: number;
  revisionResolved: number;
}

export interface ScoringSettings {
  weights: ScoringWeights;
}

export interface MemberContributionBreakdown {
  uid: string;
  user: UserProfile;
  assignedTask: PortalTask | null;
  baseCredit: number;
  taskClaimPoints: number;
  submissionPoints: number;
  completedDeliverables: number;
  totalDeliverables: number;
  approvalPoints: number;
  feedbackReplyCount: number;
  feedbackPoints: number;
  resolvedRevisionCount: number;
  revisionPoints: number;
  bonusPoints: number;
  totalPoints: number;
  percentage: number;
}

export interface PresetAccountCredential {
  uid: string;
  name: string;
  email: string;
  password: string;
  mssv: string;
  phone: string;
  role: UserRole;
  basePoints: number;
  note: string;
}

export type PortalTab =
  | 'my_work'
  | 'team_tasks'
  | 'contributions'
  | 'admin_tasks'
  | 'admin_members';

export type PortalSurface = 'admin' | 'member';

export type BackendMode = 'firebase' | 'cloud' | 'demo';
