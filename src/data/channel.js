export const CHANNEL_STORAGE_KEY = 'watchcore_channel_name';

export const LOYALTY_WINDOW_MS = 5 * 60 * 1000;

export const FORBIDDEN_CHANNEL_NAMES = ['watchcore', 'admin', 'test', 'streamer', 'chaîne', 'chaine'];

export const validateChannelName = (name) => {
  const trimmed = name.trim();
  if (!trimmed || trimmed.length < 2 || trimmed.length > 24) return false;
  if (FORBIDDEN_CHANNEL_NAMES.includes(trimmed.toLowerCase())) return false;
  return true;
};

export const loadChannelName = () => {
  try {
    const saved = localStorage.getItem(CHANNEL_STORAGE_KEY);
    if (saved && validateChannelName(saved)) return saved.trim();
  } catch {
    /* ignore */
  }
  return null;
};

export const saveChannelName = (name) => {
  const trimmed = name.trim();
  if (!validateChannelName(trimmed)) return false;
  try {
    localStorage.setItem(CHANNEL_STORAGE_KEY, trimmed);
    return true;
  } catch {
    return false;
  }
};

export const clearChannelName = () => {
  try {
    localStorage.removeItem(CHANNEL_STORAGE_KEY);
  } catch {
    /* ignore */
  }
};

/** @returns {{ chance: number, minLoss: number, maxLoss: number }} */
export const getLoyaltyRisk = (recentSwitchCount) => {
  if (recentSwitchCount <= 1) return { chance: 0, minLoss: 0, maxLoss: 0 };
  if (recentSwitchCount === 2) return { chance: 0.1, minLoss: 1, maxLoss: 1 };
  if (recentSwitchCount === 3) return { chance: 0.25, minLoss: 1, maxLoss: 2 };
  return { chance: 0.45, minLoss: 1, maxLoss: 3 };
};

export const rollFollowerLoss = (recentSwitchCount) => {
  const { chance, minLoss, maxLoss } = getLoyaltyRisk(recentSwitchCount);
  if (chance === 0 || Math.random() >= chance) return 0;
  return minLoss + Math.floor(Math.random() * (maxLoss - minLoss + 1));
};
