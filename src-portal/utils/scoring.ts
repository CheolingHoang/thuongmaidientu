import {
  FeedbackItem,
  MemberContributionBreakdown,
  PortalTask,
  ScoringSettings,
  UserProfile
} from '../types/portal';

export const CONTRIBUTION_PALETTE = [
  '#0F5E3C',
  '#157347',
  '#1E8C56',
  '#0E7490',
  '#2563EB',
  '#D97706',
  '#DC2626',
  '#7C3AED',
  '#0D9488',
  '#4F46E5'
];

export function countTaskDeliverables(task: PortalTask | null): {
  completed: number;
  total: number;
} {
  if (!task) {
    return { completed: 0, total: 0 };
  }
  const showImages = task.type === 'image' || task.type === 'hybrid';
  const showFields = task.type === 'content' || task.type === 'hybrid';

  let completed = 0;
  let total = 0;

  if (showImages) {
    total += task.slots.length;
    for (const slot of task.slots) {
      const img = task.submissions.images[slot.id];
      if (img && img.url && img.url.trim().length > 0) {
        completed += 1;
      }
    }
  }

  if (showFields) {
    total += task.fields.length;
    for (const field of task.fields) {
      const value = task.submissions.texts[field.id] || '';
      if (value.trim().length >= 20) {
        completed += 1;
      }
    }
  }

  return { completed, total };
}

export function calculateTeamContributions(
  users: UserProfile[],
  tasks: PortalTask[],
  feedbacksByTask: Record<string, FeedbackItem[]>,
  settings: ScoringSettings
): MemberContributionBreakdown[] {
  const weights = settings.weights;
  const allFeedbacks = Object.values(feedbacksByTask).flat();

  const sortedUsers = [...users].sort((a, b) => {
    if (a.role !== b.role) return a.role === 'admin' ? -1 : 1;
    return a.mssv.localeCompare(b.mssv, 'vi');
  });

  const rawList = sortedUsers.map((user) => {
    const assignedTask =
      tasks.find((task) => task.claimedBy === user.uid || task.id === user.claimedTaskId) ||
      null;

    const round1 = (value: number) => Math.round(value * 10) / 10;

    const baseCredit = Math.max(0, round1(Number(user.basePoints) || 0));
    const taskClaimPoints = assignedTask ? weights.taskClaimed : 0;

    const deliverables = countTaskDeliverables(assignedTask);
    const submissionPoints =
      deliverables.total > 0
        ? round1((deliverables.completed / deliverables.total) * weights.submissionItem)
        : 0;

    let approvalPoints = 0;
    if (assignedTask) {
      if (assignedTask.status === 'approved') {
        approvalPoints = weights.taskApproved;
      } else if (assignedTask.status === 'submitted') {
        approvalPoints = round1(weights.taskApproved * 0.5);
      }
    }

    const meaningfulReplies = allFeedbacks.filter(
      (fb) => fb.authorId === user.uid && fb.message.trim().length >= 5
    );
    const feedbackReplyCount = Math.min(meaningfulReplies.length, 10);
    const rawFeedbackPoints = feedbackReplyCount * weights.feedbackReply;

    const resolvedRevisions = allFeedbacks.filter((fb) => {
      if (!fb.isRevisionRequest || !fb.resolved) return false;
      if (fb.resolvedBy === user.uid) return true;
      return Boolean(assignedTask && fb.taskId === assignedTask.id && user.role === 'member');
    });
    const resolvedRevisionCount = resolvedRevisions.length;
    const rawRevisionPoints = resolvedRevisionCount * weights.revisionResolved;
    const interactionCap = 1;
    const feedbackPoints = Math.min(interactionCap, round1(rawFeedbackPoints));
    const revisionPoints = Math.min(
      Math.max(0, round1(interactionCap - feedbackPoints)),
      round1(rawRevisionPoints)
    );

    const bonusPoints = Math.min(1, Math.max(0, round1(Number(user.bonusPoints) || 0)));

    const totalPoints = Math.min(
      10,
      round1(
        baseCredit +
          taskClaimPoints +
          submissionPoints +
          approvalPoints +
          feedbackPoints +
          revisionPoints +
          bonusPoints
      )
    );

    return {
      uid: user.uid,
      user,
      assignedTask,
      baseCredit,
      taskClaimPoints,
      submissionPoints,
      completedDeliverables: deliverables.completed,
      totalDeliverables: deliverables.total,
      approvalPoints,
      feedbackReplyCount,
      feedbackPoints,
      resolvedRevisionCount,
      revisionPoints,
      bonusPoints,
      totalPoints,
      percentage: 0
    };
  });

  const teamTotal = rawList.reduce((acc, item) => acc + item.totalPoints, 0);

  return rawList
    .map((item) => ({
      ...item,
      percentage: teamTotal > 0 ? (item.totalPoints / teamTotal) * 100 : 0
    }))
    .sort((a, b) => b.totalPoints - a.totalPoints);
}
