import { pickFrom, pickUnique } from './chatMemory';

export const AD_COOLDOWN_SEC = 120;

export const AD_CHAT_MESSAGES = [
  'ah une pub...',
  'je reviens après la pub',
  'bon bah pause café',
  'déjà une pub ?',
  'normal faut bien soutenir',
  'ça va elle était courte',
  'les pubs ça casse un peu le rythme',
  'pub classique',
  'je reviens dans 2 min',
  'ok je fais autre chose en attendant',
];

export const AD_OVERFLOW_MESSAGES = [
  'encore une pub ?',
  'ça commence à faire beaucoup',
  'je vais revenir plus tard',
  'le rythme est cassé',
  'trop de pubs tue le live',
  'sérieux encore une pub',
  'là c\'est abusé les pubs',
  'je lurk plus si ça continue',
];

export const pickAdChatMessage = (adsPlayedThisStream, recentTexts = []) => {
  const pool =
    adsPlayedThisStream >= 3
      ? [...AD_OVERFLOW_MESSAGES, ...AD_CHAT_MESSAGES]
      : adsPlayedThisStream >= 2
        ? [...AD_CHAT_MESSAGES, ...AD_OVERFLOW_MESSAGES]
        : AD_CHAT_MESSAGES;
  return pickUnique(pool, recentTexts);
};

/**
 * @param {number} viewers
 * @param {number} adsPlayedThisStream — pubs déjà lancées ce stream (avant celle-ci)
 */
export const calcAdImpact = (viewers, adsPlayedThisStream, regularCount = 0) => {
  const tier = adsPlayedThisStream >= 2 ? 3 : adsPlayedThisStream >= 1 ? 2 : 1;

  const money = Math.round((0.5 + Math.random() * 2.5) * 100) / 100;

  let lossPct;
  if (tier === 1) lossPct = 0.05 + Math.random() * 0.08;
  else if (tier === 2) lossPct = 0.1 + Math.random() * 0.1;
  else lossPct = 0.15 + Math.random() * 0.2;

  let viewersLost = Math.floor(viewers * lossPct);
  if (viewers > 0 && viewersLost === 0) {
    viewersLost = viewers >= 8 ? 1 : Math.random() > 0.45 ? 1 : 0;
  }

  if (regularCount > 0) {
    const shield = Math.min(0.45, regularCount * 0.09);
    viewersLost = Math.max(0, Math.floor(viewersLost * (1 - shield)));
  }

  let ambianceDelta;
  if (tier === 1) ambianceDelta = -(2 + Math.floor(Math.random() * 4));
  else if (tier === 2) ambianceDelta = -(4 + Math.floor(Math.random() * 4));
  else ambianceDelta = -(6 + Math.floor(Math.random() * 4));

  if (regularCount >= 2) ambianceDelta = Math.round(ambianceDelta * 0.75);

  const duration = 10 + Math.floor(Math.random() * 11);

  return { money, viewersLost, ambianceDelta, duration, tier };
};

export const getAdTierLabel = (tier) => {
  if (tier >= 3) return 'impact fort';
  if (tier === 2) return 'impact moyen';
  return 'impact faible';
};
