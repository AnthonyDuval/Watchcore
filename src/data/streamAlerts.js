const FOLLOWER_USERNAMES = [
  'PixelMango',
  'LurkKnight',
  'NovaFox',
  'ChillGoblin',
  'StreamPanda',
  'EchoViewer',
  'PurpleDuck',
  'CaptainFan',
  'CozyGhost',
  'NightOtter',
  'VioletWolf',
  'SoftPixel',
  'MoonLurker',
  'TinyDragon',
  'CloudFan99',
  'RustyOtter',
  'QuietPanda',
  'MellowFox',
  'DuskViewer',
  'WarmGhost',
];

const SUB_USERNAMES = [
  'GoldenNova',
  'RoyalViewer',
  'PrimeOtter',
  'CrownFox',
  'VIPGhost',
  'LegendDuck',
  'StarKnight',
  'ElitePanda',
  'DiamondLurk',
  'PlatinumFan',
  'NobleStream',
  'ApexViewer',
];

export const FOLLOW_GREETINGS = [
  'salut',
  'yo',
  'hello',
  'bien joué le live',
  'je follow',
  'je reste un peu',
  'bonne vibe',
  'première fois ici',
  'je découvre la chaîne',
  'ça a l\'air cool',
  'je vais regarder un peu',
  'petit follow',
  'continue comme ça',
  'j\'aime bien l\'ambiance',
  'ça mérite un follow',
  'ça chill ici',
  'je pose mon follow',
  'nouveau follower ici',
  'bonsoir',
  'le stream est sympa',
  'je viens d\'arriver',
  'je vais lurk',
  'bonne découverte',
  'le gameplay est propre',
  'ça fait plaisir les petits streams',
  'ça a du potentiel',
  'force à toi',
  'ça commence bien',
  'je repasserai',
  'j\'aime bien ce jeu',
  'petit follow mérité',
  'bonne ambiance',
  'le live est clean',
  'ça me plaît bien',
  'je soutiens',
  'ça mérite plus de viewers',
  'salut le chat',
  'bonne soirée',
  'je tombe sur le live par hasard',
  'ça a l\'air chill',
  'petite commu sympa',
  'ça donne envie de rester',
  'j\'aime bien la vibe',
  'je vais rester un moment',
  'nouveau dans la commu',
  'propre le stream',
  'ça fait plaisir',
  'content d\'être là',
  'ça change des gros streamers',
  'bon courage pour la chaîne',
  'coucou',
  'hey',
  'je viens de follow :)',
  'follow posé',
  'petit coucou en passant',
  'sympa comme live',
  'j\'me pose ici',
  'tranquille',
  'nice',
  'gg le stream',
];

const SUB_GREETINGS = [
  'je m\'abonne',
  'sub posé',
  'je soutiens la chaîne',
  'continue comme ça, je sub',
  'petit sub pour t\'encourager',
  'je reviendrai souvent',
  'mérité le sub',
  'belle chaîne',
  'sub de la part d\'un lurker',
  'je crois en la chaîne',
];

const pick = (pool, exclude = []) => {
  const available = pool.filter((name) => !exclude.includes(name));
  const list = available.length > 0 ? available : pool;
  return list[Math.floor(Math.random() * list.length)];
};

const pickGreeting = (pool) => pool[Math.floor(Math.random() * pool.length)];

/** @param {'follow' | 'sub'} type */
export const createStreamAlert = (type, recentUsernames = []) => {
  const username =
    type === 'follow'
      ? pick(FOLLOWER_USERNAMES, recentUsernames)
      : pick(SUB_USERNAMES, recentUsernames);

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    username,
    message:
      type === 'follow'
        ? `Nouveau follower : ${username}`
        : `Nouvel abonné : ${username}`,
    createdAt: Date.now(),
  };
};

export const pickFollowGreeting = () => pickGreeting(FOLLOW_GREETINGS);

export const pickSubGreeting = () => pickGreeting(SUB_GREETINGS);

export const ALERT_DURATION_MS = {
  follow: 4000,
  sub: 5000,
};
