import { pickUnique } from './chatMemory';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const RAID_LEADERS = [
  'PixelCrew',
  'NovaFox',
  'ChillSquad',
  'LurkPack',
  'MiniRaiders',
  'CozyClub',
  'NightOwls',
  'PurpleGang',
];

export const CLIP_MESSAGES = [
  'quelqu\'un clip ça',
  'ce moment mérite un clip',
  'clip envoyé à un pote',
  'faut clip ce passage',
  'j\'ai clip en direct',
  'moment clipable là',
];

export const STAY_GAME_MESSAGES = [
  'reste sur ce jeu stp',
  'j\'aime bien ce contenu là',
  'continue comme ça sur ce jeu',
  'ne change pas tout de suite',
  'on est bien sur ce live',
  'garde ce jeu encore un peu',
];

export const IDENTITY_MESSAGES = [
  'j\'aimais bien quand la chaîne restait sur Survival',
  'je sais pas trop quel est le style de la chaîne',
  'ça part un peu dans tous les sens',
  'faut choisir une direction non ?',
  'un peu perdu avec tous les changements',
  'j\'espère qu\'il va se spécialiser',
];

export const HYPE_CHAT_MESSAGES = [
  'W LET\'S GO',
  'ce moment est insane',
  'chat on hype',
  'go go go',
  'incroyable ce passage',
  'pog',
];

export const REGULAR_WELCOME_MESSAGES = [
  'content de revenir sur le live',
  'habitué du coin, salut',
  'encore moi mdrr',
  'je reviens souvent ici',
  'la commu me manquait',
];

export const REGULAR_POSITIVE = [
  'toujours aussi bon ce stream',
  'j\'adore revenir ici',
  'bonne vibe comme d\'hab',
  'la chaîne progresse bien',
  'on est fidèles au live',
  'commu qui grandit doucement',
];

export const EVENT_TYPE_LABELS = {
  raid: 'Raid',
  clip: 'Clip',
  follow: 'Follow',
  sub: 'Sub',
  don: 'Don',
  ban: 'Ban',
  follow_loss: 'Followers perdus',
  hype: 'Hype',
  regular: 'Habitue',
  identity: 'Identite',
  bot_spam: 'Spam bot',
  stay_game: 'Demande chat',
  ad: 'Pub',
  comm: 'Communication',
};

/** Intervalle entre vérifications d'événements (~50–120 s) */
export const getStreamEventCheckDelay = () => 50000 + Math.random() * 70000;

export const createRaidEvent = () => {
  const leader = pick(RAID_LEADERS);
  const count = 2 + Math.floor(Math.random() * 7);
  const variant = Math.random() > 0.5 ? 'mini' : 'arrive';
  const overlayText =
    variant === 'mini'
      ? `Mini raid de ${leader} avec ${count} viewers !`
      : `${leader} arrive avec ${count} personnes !`;

  return { leader, count, overlayText };
};

export const pickClipMessage = (recentTexts = []) => pickUnique(CLIP_MESSAGES, recentTexts);
export const pickStayGameMessage = (recentTexts = []) => pickUnique(STAY_GAME_MESSAGES, recentTexts);
export const pickIdentityMessage = (recentTexts = []) => pickUnique(IDENTITY_MESSAGES, recentTexts);
export const pickHypeChatMessage = (recentTexts = []) => pickUnique(HYPE_CHAT_MESSAGES, recentTexts);
export const pickRegularWelcome = (recentTexts = []) => pickUnique(REGULAR_WELCOME_MESSAGES, recentTexts);
export const pickRegularPositive = (recentTexts = []) => pickUnique(REGULAR_POSITIVE, recentTexts);

/**
 * Choisit un type d'événement rare éligible.
 * @param {{ viewers: number, durationSec: number, gameSwitchCount: number }} ctx
 */
export const pickStreamEventType = (ctx) => {
  if (Math.random() > 0.24) return null;

  const { viewers, durationSec } = ctx;
  const pool = [];

  if (durationSec >= 180 && viewers >= 4) {
    pool.push('raid', 'raid');
  }
  if (viewers > 5) {
    pool.push('clip', 'clip', 'clip');
  }
  if (viewers >= 8 && durationSec >= 120) {
    pool.push('stay_game');
  }
  if (viewers >= 5) {
    pool.push('hype', 'hype');
  }
  if (viewers >= 7 && Math.random() > 0.65) {
    pool.push('bot_spam');
  }

  if (pool.length === 0) return null;
  return pick(pool);
};
