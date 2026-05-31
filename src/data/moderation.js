export const CHAT_AMBIANCE_INITIAL = 80;
export const CHAT_HEALTH_INITIAL = CHAT_AMBIANCE_INITIAL;

export const getAmbianceLabel = (value) => {
  if (value >= 80) return 'Bonne vibe';
  if (value >= 60) return 'Chat actif';
  if (value >= 40) return 'Tension légère';
  if (value >= 20) return 'Chat toxique';
  return 'Modération urgente';
};

export const getAmbianceClass = (value) => {
  if (value >= 80) return 'great';
  if (value >= 60) return 'active';
  if (value >= 40) return 'tense';
  if (value >= 20) return 'toxic';
  return 'critical';
};

export const getChatHealthLabel = getAmbianceLabel;
export const getChatHealthClass = (v) => {
  const c = getAmbianceClass(v);
  if (c === 'great') return 'healthy';
  if (c === 'active') return 'agitated';
  if (c === 'tense') return 'agitated';
  if (c === 'toxic') return 'toxic';
  return 'critical';
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const PROBLEMATIC_PROFILES = [
  { username: 'ToxicRat', type: 'troll' },
  { username: 'AdBot_92', type: 'bot' },
  { username: 'FreeCoinsBot', type: 'bot' },
  { username: 'RageViewer', type: 'toxic' },
  { username: 'PromoKing', type: 'bot' },
  { username: 'BadVibes', type: 'toxic' },
  { username: 'ScamLinkBot', type: 'bot' },
];

export const TYPE_LABELS = {
  bot: 'Bot',
  toxic: 'Toxique',
  troll: 'Troll',
};

/** @param {string} type @param {string[]} usedNames @param {(type: string) => string} messagePicker */
export const createProblematicViewerOfType = (type, usedNames = [], messagePicker) => {
  const isBlocked = (name) => usedNames.includes(name);

  let pool = PROBLEMATIC_PROFILES.filter((p) => p.type === type && !isBlocked(p.username));
  if (pool.length === 0) {
    pool = PROBLEMATIC_PROFILES.filter((p) => !isBlocked(p.username));
  }
  if (pool.length === 0) return null;

  const profile = pick(pool);
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    username: profile.username,
    type: profile.type,
    message: messagePicker(profile.type),
  };
};

/** @deprecated use createProblematicViewerOfType */
export const createProblematicViewer = (usedNames = [], messagePicker) =>
  createProblematicViewerOfType('bot', usedNames, messagePicker);

export const getAmbianceDrain = (type) => {
  if (type === 'bot') return 4;
  if (type === 'troll') return 7;
  return 6;
};

export const getHealthDrain = getAmbianceDrain;

export const getBanAmbianceBoost = (type) => {
  if (type === 'bot') return 5;
  if (type === 'troll') return 6;
  return 8;
};

export const getBanHealthBoost = getBanAmbianceBoost;

export const formatBanSystemMessage = (username) =>
  `${username} a été banni par la modération.`;

export const DELETED_MESSAGE_TEXT = 'La modération a supprimé ce message';

export const BAN_VIEWER_LOSS_CHANCE = 0.15;
export const RAPID_BAN_WINDOW_MS = 2 * 60 * 1000;
export const RAPID_BAN_THRESHOLD = 3;

export const rollBanViewerLoss = (recentBanCount) => {
  if (recentBanCount >= RAPID_BAN_THRESHOLD) {
    return 1 + Math.floor(Math.random() * 3);
  }
  if (Math.random() < BAN_VIEWER_LOSS_CHANCE) return 1;
  return 0;
};

export const getSpawnDelay = (unbannedBots = 0) => {
  const base = 22000 + Math.random() * 28000;
  if (unbannedBots > 0) return base * 0.65;
  return base;
};

export const getSpawnChance = (viewers, ambiance, streamDurationSec, unbannedBots = 0) => {
  if (streamDurationSec < 45) return 0.08;

  let chance = 0.2;
  if (viewers >= 20) chance = 0.45;
  else if (viewers >= 8) chance = 0.32;
  else if (viewers >= 3) chance = 0.22;

  if (ambiance < 40) chance += 0.18;
  else if (ambiance < 60) chance += 0.08;

  if (unbannedBots > 0) chance += 0.15 * unbannedBots;

  return Math.min(chance, 0.72);
};

export const pickSpawnType = (ambiance, unbannedBots) => {
  if (unbannedBots > 0 && Math.random() > 0.4) return 'bot';
  if (ambiance < 35 && Math.random() > 0.5) return Math.random() > 0.5 ? 'toxic' : 'troll';
  if (Math.random() > 0.55) return 'bot';
  return Math.random() > 0.5 ? 'toxic' : 'troll';
};
