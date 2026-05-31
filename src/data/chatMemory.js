export const RECENT_CHAT_LIMIT = 30;

export const pickFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Choisit une phrase en évitant celles utilisées récemment dans le chat. */
export const pickUnique = (pool, recentTexts = []) => {
  if (!pool?.length) return '';
  const recent = new Set(recentTexts);
  const fresh = pool.filter((text) => !recent.has(text));
  return pickFrom(fresh.length > 0 ? fresh : pool);
};

export const rememberChatText = (recentRef, text) => {
  if (!text || typeof text !== 'string') return;
  recentRef.current = [...recentRef.current, text].slice(-RECENT_CHAT_LIMIT);
};
