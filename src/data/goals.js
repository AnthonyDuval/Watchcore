export const CHANNEL_GOALS = [
  { id: 'f10', target: 10, label: 'Atteindre 10 followers' },
  { id: 'f25', target: 25, label: 'Atteindre 25 followers' },
  { id: 'f50', target: 50, label: 'Atteindre 50 followers' },
  { id: 'f100', target: 100, label: 'Atteindre 100 followers — affiliation' },
];

export const getGoalStatus = (followers, target) =>
  followers >= target ? 'done' : 'progress';

export const getGoalProgress = (followers, target) =>
  Math.min(100, Math.round((followers / target) * 100));
