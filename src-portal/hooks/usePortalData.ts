import { useCallback, useEffect, useMemo, useState } from 'react';
import { isFirebaseConfigured } from '../lib/firebase';
import {
  getInitialBackendMode,
  resolveBackendMode,
  subscribePortalAuth,
  subscribePortalCollections
} from '../services/portalService';
import {
  BackendMode,
  FeedbackItem,
  PortalSurface,
  PortalTask,
  ScoringSettings,
  SiteContentOverrides,
  UserProfile
} from '../types/portal';
import { getPortalSurface } from '../utils/routing';
import { calculateTeamContributions } from '../utils/scoring';
import { DEFAULT_SCORING_SETTINGS } from '../utils/seedData';

export function usePortalData() {
  const [surface] = useState<PortalSurface>(() => getPortalSurface());
  const [mode, setMode] = useState<BackendMode>(() => getInitialBackendMode());
  const [modeResolved, setModeResolved] = useState<boolean>(isFirebaseConfigured);
  const [authUid, setAuthUid] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [tasks, setTasks] = useState<PortalTask[]>([]);
  const [feedbacksByTask, setFeedbacksByTask] = useState<Record<string, FeedbackItem[]>>({});
  const [scoringSettings, setScoringSettings] = useState<ScoringSettings>(
    DEFAULT_SCORING_SETTINGS
  );
  const [siteContent, setSiteContent] = useState<SiteContentOverrides>({});
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void resolveBackendMode().then((detected) => {
      if (active) {
        setMode(detected);
        setModeResolved(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!modeResolved) return undefined;
    setAuthReady(false);
    const unsub = subscribePortalAuth(
      mode,
      (uid) => {
        setAuthUid(uid);
        setAuthReady(true);
      },
      surface
    );
    return unsub;
  }, [mode, modeResolved, surface]);

  useEffect(() => {
    if (!modeResolved || !authUid) {
      setUsers([]);
      setTasks([]);
      setFeedbacksByTask({});
      return;
    }

    setDataError(null);
    const unsub = subscribePortalCollections(
      mode,
      {
        onUsers: (list) => setUsers(list),
        onTasks: (list) => setTasks(list),
        onFeedbacks: (taskId, list) => {
          setFeedbacksByTask((prev) => ({
            ...prev,
            [taskId]: list
          }));
        },
        onScoring: (settings) => setScoringSettings(settings),
        onSiteContent: (content) => setSiteContent(content),
        onError: (err) => setDataError(err.message)
      },
      surface
    );

    return unsub;
  }, [mode, modeResolved, authUid, surface]);

  const currentUser = useMemo(() => {
    if (!authUid) return null;
    return users.find((item) => item.uid === authUid) || null;
  }, [authUid, users]);

  const contributions = useMemo(
    () => calculateTeamContributions(users, tasks, feedbacksByTask, scoringSettings),
    [users, tasks, feedbacksByTask, scoringSettings]
  );

  const switchToDemoMode = useCallback(() => {
    setMode('demo');
    setModeResolved(true);
  }, []);

  const refreshSessionUid = useCallback((uid: string | null) => {
    setAuthUid(uid);
  }, []);

  return {
    surface,
    mode,
    isFirebaseConfigured,
    authUid,
    authReady,
    currentUser,
    users,
    tasks,
    feedbacksByTask,
    scoringSettings,
    siteContent,
    contributions,
    dataError,
    switchToDemoMode,
    refreshSessionUid
  };
}
