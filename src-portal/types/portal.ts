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
  | 'admin_members'
  | 'admin_site';

export type PortalSurface = 'admin' | 'member';

export type BackendMode = 'firebase' | 'cloud' | 'demo';

export interface SiteKpiItem {
  target: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface SiteChannelItem {
  name: string;
  share: number;
  revenue: number;
  orders: number;
  detail: string;
}

export interface SiteSkuItem {
  sku: string;
  spec: string;
  listPrice: number;
  salePrice: number;
  role: string;
  roleTone: 'blue' | 'red' | 'gold' | 'navy' | 'emerald';
  note: string;
}

export interface SiteMonthlyItem {
  month: string;
  phase: string;
  revenue: number;
  marketing: number;
  profit: number;
  orders: number;
  aov: number;
  roas: number;
  focus: string;
  milestones: string[];
}

export interface SiteRiskItem {
  risk: string;
  severity: 'Cao' | 'Trung bình – Cao' | 'Trung bình';
  impact: string;
  mitigation: string;
}

export interface SiteContentConfig {
  brandLabel: string;
  heroEyebrow: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroBadgeTop: string;
  footerAuthor: string;
  footerRightText: string;
  academic: {
    school: string;
    faculty: string;
    subject: string;
    academicYear: string;
    classCode: string;
    groupName: string;
    lecturer: string;
  };
  heroKpis: SiteKpiItem[];
  channels: SiteChannelItem[];
  overviewTitleLine1: string;
  overviewTitleLine2: string;
  overviewChartHeadline: string;
  overviewParagraph1: string;
  overviewParagraph2: string;
  persona: {
    name: string;
    locations: string;
    income: string;
    childAge: string;
  };
  images: {
    heroFarmUrl: string;
    productShowcaseUrl: string;
    seoAnalyticsUrl: string;
    livestreamUrl: string;
    fastDeliveryUrl: string;
  };
  visibleSections: {
    overview: boolean;
    pillarsMarket: boolean;
    keywordListing: boolean;
    pricingCreative: boolean;
    financialRoadmap: boolean;
    conclusionRisk: boolean;
  };
  skuPricing: SiteSkuItem[];
  zaloOa: {
    accountName: string;
    triggerTiming: string;
    voucherCode: string;
    greeting: string;
    body: string;
    ctaButton: string;
  };
  monthlyForecast: SiteMonthlyItem[];
  risks: SiteRiskItem[];
  conclusionTag: string;
  conclusionTitle: string;
  conclusionDescription: string;
  updatedAt?: string;
}

export type SiteContentOverrides = Partial<SiteContentConfig>;

export interface AdminMemberUpdatePatch {
  name: string;
  email: string;
  mssv: string;
  phone: string;
  role: UserRole;
  basePoints: number;
  bonusPoints: number;
  newPassword?: string;
}
