import { pickUnique } from './chatMemory';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const MIN_MESSAGES_FOR_REGULAR = 4;
export const MIN_STREAMS_FOR_REGULAR = 2;

export const REGULAR_MESSAGES = [
  'je repasse comme promis',
  'toujours là',
  'ça devient notre petit rendez-vous',
  'j\'étais là au dernier live',
  'la chaîne grandit doucement',
  'content de revoir du monde ici',
  'je commence à connaître les pseudos du chat',
  'toujours aussi bon ce stream',
  'j\'adore revenir ici',
  'bonne vibe comme d\'hab',
  'on est fidèles au live',
  'commu qui grandit doucement',
  'content de revenir sur le live',
  'habitué du coin, salut',
  'encore moi mdrr',
  'je reviens souvent ici',
  'la commu me manquait',
];

export const REGULAR_DEFENSE = [
  'laisse le streamer tranquille',
  'c\'est cool ici arrête',
  'on est bien ne casse pas l\'ambiance',
  'respecte le live stp',
  'le streamer fait de son mieux',
  'calme-toi le chat va bien',
  'on protège notre petite commu',
  'sois cool avec le streamer',
];

export const REGULAR_CONVERSATION_LINES = [
  [
    'content de vous revoir les habitués',
    'pareil, on se retrouve',
    'la commu prend forme',
  ],
  [
    'on se connaît presque maintenant',
    'mdrr oui c\'est notre coin',
    'j\'aime bien cette petite bande',
  ],
  [
    'depuis combien de temps tu suis ?',
    'quelques lives déjà',
    'on est fidèles au stream',
  ],
  [
    'le chat est plus sympa qu\'avant',
    'normal y\'a du monde régulier',
    'ça fait plaisir',
  ],
  [
    'j\'ai parlé de la chaîne à un pote',
    'nice le bouche-à-oreille',
    'faut faire grandir la commu',
  ],
];

export const getCommunityLabel = (regularCount) => {
  if (regularCount >= 6) return 'Communauté active';
  if (regularCount >= 3) return 'Noyau fidèle';
  if (regularCount >= 1) return 'Quelques habitués';
  return 'Communauté fragile';
};

export const getLoyaltyScore = (regularCount) => {
  if (regularCount === 0) return 10;
  return Math.min(100, 15 + regularCount * 14);
};

export const pickRegularMessage = (recentTexts = []) =>
  pickUnique(REGULAR_MESSAGES, recentTexts);

export const pickRegularDefense = (recentTexts = []) =>
  pickUnique(REGULAR_DEFENSE, recentTexts);

export const pickRegularWelcome = (recentTexts = []) =>
  pickUnique(
    [
      'content de revenir sur le live',
      'habitué du coin, salut',
      'encore moi, on se retrouve',
      'la commu me manquait',
      'je repasse comme promis',
    ],
    recentTexts
  );

/** @param {string[]} regularViewers @param {string[]} banned */
export const pickRegularChatter = (regularViewers, banned = []) => {
  const available = regularViewers.filter((u) => !banned.includes(u));
  if (available.length === 0) return null;
  return pick(available);
};

/**
 * @param {string[]} usernames
 * @returns {{ id: string, mood: string, messages: { user: string, text: string }[] }}
 */
export const buildRegularConversation = (usernames) => {
  const pool = [...usernames];
  const count = Math.min(pool.length, 2 + Math.floor(Math.random() * 2));
  const picked = [];
  while (picked.length < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }

  const template = pick(REGULAR_CONVERSATION_LINES);
  return {
    id: `regular-bond-${Date.now()}`,
    mood: 'positive',
    messages: template.map((text, i) => ({
      user: picked[i % picked.length],
      text,
    })),
  };
};

export const getRegularChatBoost = (regularCount) =>
  1 + Math.min(0.28, regularCount * 0.05);

export const getRegularStabilityBoost = (regularCount) =>
  Math.min(0.35, regularCount * 0.06);

export const getToxicDrainMultiplier = (regularCount) =>
  Math.max(0.55, 1 - regularCount * 0.08);

export const getRegularConversationDelay = () => 90000 + Math.random() * 120000;

export const canBecomeRegular = (username, profile, followedUsernames) =>
  profile.messageCount >= MIN_MESSAGES_FOR_REGULAR
  && profile.streamIds.length >= MIN_STREAMS_FOR_REGULAR
  && followedUsernames.has(username);
