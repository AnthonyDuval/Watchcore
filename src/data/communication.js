const randInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

export const COMM_OPTIONS = [
  {
    id: 'small',
    name: 'Petite promo',
    cost: 2,
    viewersRange: [1, 4],
    followersRange: [0, 1],
    followChance: 0.35,
    statusLabel: 'Petite promo active : quelques curieux pourraient arriver.',
  },
  {
    id: 'social',
    name: 'Campagne réseaux',
    cost: 10,
    viewersRange: [4, 12],
    followersRange: [1, 3],
    followChance: 0.6,
    statusLabel: 'Campagne réseaux active : visibilité améliorée.',
  },
  {
    id: 'collab',
    name: 'Collab sponsorisée',
    cost: 25,
    viewersRange: [10, 30],
    followersRange: [3, 8],
    followChance: 0.82,
    statusLabel: 'Collab sponsorisée : gros pic possible au prochain stream.',
  },
];

export const getCommOption = (id) => COMM_OPTIONS.find((o) => o.id === id);

/**
 * @param {string} optionId
 * @param {number} chatAmbiance
 */
export const createPromotionBoost = (optionId, chatAmbiance = 80) => {
  const option = getCommOption(optionId);
  if (!option) return null;

  const viewersRemaining = randInt(option.viewersRange[0], option.viewersRange[1]);
  const followersPotential = randInt(option.followersRange[0], option.followersRange[1]);

  let unfaithful = false;
  if (option.id === 'collab' && chatAmbiance < 45 && Math.random() > 0.55) {
    unfaithful = true;
  }

  return {
    type: option.id,
    name: option.name,
    viewersRemaining,
    followersPotential,
    followChance: option.followChance,
    unfaithful,
    statusLabel: option.statusLabel,
    lastAction: `${option.name} lancée`,
    purchasedAt: Date.now(),
  };
};

export const getBoostSummary = (boost) => {
  if (!boost) return null;
  return {
    viewers: boost.viewersRemaining,
    followers: boost.followersPotential,
    label: boost.statusLabel,
    lastAction: boost.lastAction,
    unfaithful: boost.unfaithful,
  };
};

export const estimateCommImpact = (boost) => {
  if (!boost) return 'Aucun boost actif.';
  const parts = [
    `~${boost.viewersRemaining} viewers potentiels`,
    boost.followersPotential > 0 ? `~${boost.followersPotential} followers possibles` : null,
  ].filter(Boolean);
  if (boost.unfaithful) parts.push('audience peu fidèle');
  return parts.join(' · ');
};
