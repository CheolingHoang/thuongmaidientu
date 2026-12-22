import type {
  FeedbackItem,
  PortalTask,
  PresetAccountCredential,
  ScoringSettings,
  UserProfile
} from '../src-portal/types/portal';

export declare const MAIN_SITE_URL: string;
export declare const DEFAULT_ADMIN_PASSWORD: string;
export declare const DEFAULT_TEAM_PASSWORD: string;
export declare const DEFAULT_SCORING_SETTINGS: ScoringSettings;
export declare const PRESET_TEAM_ACCOUNTS: PresetAccountCredential[];
export declare function createInitialUserProfiles(nowIso: string): UserProfile[];
export declare function createInitialTasks(nowIso: string): PortalTask[];
export declare function createInitialFeedbacks(nowIso: string): Record<string, FeedbackItem[]>;
