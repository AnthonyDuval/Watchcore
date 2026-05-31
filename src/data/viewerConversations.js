/**
 * Mini-conversations entre viewers (rares, viewers >= 10).
 * @typedef {{ user: string, text: string }} ConvMessage
 * @typedef {{ id: string, messages: ConvMessage[], gameType?: string | null, mood?: string }} ViewerConversation
 */

/** @type {ViewerConversation[]} */
export const VIEWER_CONVERSATIONS = [
  {
    id: 'game-know-horror',
    gameType: 'horror',
    mood: 'neutral',
    messages: [
      { user: 'NovaFox', text: 'vous connaissez ce jeu ?' },
      { user: 'PixelMango', text: 'ouais j\'y jouais avant' },
      { user: 'ChillGoblin', text: 'l\'ambiance est incroyable dessus' },
    ],
  },
  {
    id: 'channel-discovery',
    mood: 'positive',
    messages: [
      { user: 'EchoViewer', text: 'ça fait longtemps que vous regardez cette chaîne ?' },
      { user: 'NightOtter', text: 'quelques lives déjà' },
      { user: 'PurpleDuck', text: 'je viens juste de découvrir' },
    ],
  },
  {
    id: 'horror-stress',
    gameType: 'horror',
    mood: 'neutral',
    messages: [
      { user: 'DarkSoul77', text: 'ce jeu me stresse' },
      { user: 'LunaStream', text: 'le prochain jumpscare va tuer le streamer mdrr' },
      { user: 'xNightOwl', text: 'cette ambiance est horrible j\'adore' },
    ],
  },
  {
    id: 'horror-fans',
    gameType: 'horror',
    mood: 'positive',
    messages: [
      { user: 'CozyGhost', text: 'j\'adore les jeux d\'horreur en live' },
      { user: 'StreamPanda', text: 'pareil ça tensionne trop bien' },
    ],
  },
  {
    id: 'survival-chill',
    gameType: 'survival',
    mood: 'positive',
    messages: [
      { user: 'SoftPixel', text: 'ce jeu est ultra chill' },
      { user: 'MoonLurker', text: 'la base commence à être propre' },
      { user: 'TinyDragon', text: 'le farm va être long par contre' },
    ],
  },
  {
    id: 'survival-want-play',
    gameType: 'survival',
    mood: 'positive',
    messages: [
      { user: 'CloudFan99', text: 'ça me donne envie de relancer le jeu' },
      { user: 'VioletWolf', text: 'same j\'ai pas touché depuis des mois' },
    ],
  },
  {
    id: 'channel-potential',
    mood: 'positive',
    messages: [
      { user: 'CaptainFan', text: 'la chaîne a du potentiel' },
      { user: 'LurkKnight', text: 'j\'aime bien les petits streams' },
      { user: 'NovaFox', text: 'ça change des gros streamers' },
    ],
  },
  {
    id: 'stream-duration',
    mood: 'neutral',
    messages: [
      { user: 'PixelMango', text: 'ça fait combien de temps qu\'il stream ?' },
      { user: 'ChillGoblin', text: 'pas long je crois' },
      { user: 'EchoViewer', text: 'on verra si ça tient' },
    ],
  },
  {
    id: 'regulars-last-live',
    mood: 'neutral',
    messages: [
      { user: 'NightOtter', text: 't\'étais là au dernier live ?' },
      { user: 'PurpleDuck', text: 'oui le chat était plus calme' },
      { user: 'DarkSoul77', text: 'ça grandit doucement' },
    ],
  },
  {
    id: 'funny-five-minutes',
    mood: 'funny',
    messages: [
      { user: 'LunaStream', text: 'je suis venu pour 5 minutes' },
      { user: 'xNightOwl', text: 'et maintenant ça fait 1h' },
      { user: 'CozyGhost', text: 'classique' },
    ],
  },
  {
    id: 'funny-lurk-gang',
    mood: 'funny',
    messages: [
      { user: 'StreamPanda', text: 'je lurk depuis tout à l\'heure' },
      { user: 'SoftPixel', text: 'le lurk gang est présent' },
      { user: 'MoonLurker', text: 'présent aussi 👀' },
    ],
  },
  {
    id: 'twitch-clip',
    mood: 'positive',
    messages: [
      { user: 'TinyDragon', text: 'quelqu\'un a clip ce moment ?' },
      { user: 'CloudFan99', text: 'pas encore mais faudrait' },
      { user: 'VioletWolf', text: 'ce passage était incroyable' },
    ],
  },
  {
    id: 'chat-active',
    mood: 'positive',
    messages: [
      { user: 'CaptainFan', text: 'le chat devient actif là' },
      { user: 'LurkKnight', text: 'ouais ça parle plus qu\'au début' },
    ],
  },
  {
    id: 'horror-jumpscare-bet',
    gameType: 'horror',
    mood: 'funny',
    messages: [
      { user: 'NovaFox', text: 'pariez jumpscare dans 30 sec' },
      { user: 'PixelMango', text: 'j\'mise oui' },
      { user: 'ChillGoblin', text: 'il va crier c\'est sûr' },
    ],
  },
  {
    id: 'survival-base-debate',
    gameType: 'survival',
    mood: 'neutral',
    messages: [
      { user: 'EchoViewer', text: 'faut agrandir la base non ?' },
      { user: 'NightOtter', text: 'ouais avant la nuit' },
      { user: 'PurpleDuck', text: 'il va galérer je le sens' },
    ],
  },
  {
    id: 'brb-wait',
    gameType: 'brb',
    mood: 'neutral',
    messages: [
      { user: 'DarkSoul77', text: 'pause café ?' },
      { user: 'LunaStream', text: 'on attend tranquille' },
      { user: 'xNightOwl', text: 'je reste en lurk' },
    ],
  },
  {
    id: 'brb-back-soon',
    gameType: 'brb',
    mood: 'positive',
    messages: [
      { user: 'CozyGhost', text: 'reviens vite stp' },
      { user: 'StreamPanda', text: 'le chat garde la maison' },
    ],
  },
  {
    id: 'channel-small-comfy',
    mood: 'positive',
    messages: [
      { user: 'SoftPixel', text: 'petite commu mais sympa' },
      { user: 'MoonLurker', text: 'on se connaît presque mdrr' },
      { user: 'TinyDragon', text: 'c\'est cozy comme ça' },
    ],
  },
  {
    id: 'game-change-tense',
    mood: 'tense',
    messages: [
      { user: 'CloudFan99', text: 'j\'aime bien ce jeu' },
      { user: 'VioletWolf', text: 'bof il change trop souvent' },
      { user: 'CaptainFan', text: 'faut choisir une direction quand même' },
    ],
  },
  {
    id: 'game-preference-split',
    mood: 'tense',
    messages: [
      { user: 'LurkKnight', text: 'moi j\'préfère l\'horreur perso' },
      { user: 'NovaFox', text: 'survival c\'est mieux non ?' },
      { user: 'PixelMango', text: 'les deux ont du charme laissez-le choisir' },
    ],
  },
  {
    id: 'horror-scared',
    gameType: 'horror',
    mood: 'funny',
    messages: [
      { user: 'ChillGoblin', text: 'j\'ai sursauté sur mon clavier' },
      { user: 'EchoViewer', text: 'pareil j\'ai failli tomber de ma chaise' },
      { user: 'NightOtter', text: 'mdrr le chat en PLS' },
    ],
  },
  {
    id: 'survival-craft-talk',
    gameType: 'survival',
    mood: 'neutral',
    messages: [
      { user: 'PurpleDuck', text: 'le craft est clean sur ce jeu' },
      { user: 'DarkSoul77', text: 'ouais bien optimisé' },
    ],
  },
  {
    id: 'first-time-here',
    mood: 'positive',
    messages: [
      { user: 'LunaStream', text: 'première fois sur le live' },
      { user: 'xNightOwl', text: 'bienvenue' },
      { user: 'CozyGhost', text: 'installe-toi' },
    ],
  },
  {
    id: 'regular-recognize',
    mood: 'positive',
    messages: [
      { user: 'StreamPanda', text: 'j\'reconnais des pseudos du chat d\'avant' },
      { user: 'SoftPixel', text: 'ouais on revient souvent' },
      { user: 'MoonLurker', text: 'habitués du coin' },
    ],
  },
  {
    id: 'sound-quality',
    mood: 'neutral',
    messages: [
      { user: 'TinyDragon', text: 'le son est correct vous trouvez ?' },
      { user: 'CloudFan99', text: 'ouais RAS pour moi' },
      { user: 'VioletWolf', text: 'nickel de mon côté' },
    ],
  },
  {
    id: 'game-recommend',
    mood: 'neutral',
    messages: [
      { user: 'CaptainFan', text: 'faut qu\'il teste d\'autres jeux aussi' },
      { user: 'LurkKnight', text: 'il explore déjà t\'inquiète' },
    ],
  },
  {
    id: 'horror-atmosphere',
    gameType: 'horror',
    mood: 'positive',
    messages: [
      { user: 'NovaFox', text: 'l\'ambiance sonore est folle' },
      { user: 'PixelMango', text: 'j\'ai les poils qui se dressent' },
      { user: 'ChillGoblin', text: 'Horror Night c\'est un bon choix' },
    ],
  },
  {
    id: 'survival-explore',
    gameType: 'survival',
    mood: 'positive',
    messages: [
      { user: 'EchoViewer', text: 'exploration satisfying là' },
      { user: 'NightOtter', text: 'j\'aime bien ce genre de rythme' },
    ],
  },
  {
    id: 'funny-background',
    mood: 'funny',
    messages: [
      { user: 'PurpleDuck', text: 'je mets le stream en fond en travaillant' },
      { user: 'DarkSoul77', text: 'pareil multitâche activé' },
      { user: 'LunaStream', text: 'productivité + entertainment' },
    ],
  },
  {
    id: 'twitch-meta',
    mood: 'neutral',
    messages: [
      { user: 'xNightOwl', text: 'le gameplay est propre aujourd\'hui' },
      { user: 'CozyGhost', text: 'franchement oui' },
      { user: 'StreamPanda', text: 'gg pour la session' },
    ],
  },
  {
    id: 'community-growing',
    mood: 'positive',
    messages: [
      { user: 'SoftPixel', text: 'y\'a plus de monde qu\'avant non ?' },
      { user: 'MoonLurker', text: 'ouais ça monte petit à petit' },
      { user: 'TinyDragon', text: 'bon signe' },
    ],
  },
  {
    id: 'tense-pace',
    mood: 'tense',
    messages: [
      { user: 'CloudFan99', text: 'un peu lent là non ?' },
      { user: 'VioletWolf', text: 'c\'est posé c\'est pas lent' },
      { user: 'CaptainFan', text: 'chacun son truc' },
    ],
  },
  {
    id: 'horror-watch-together',
    gameType: 'horror',
    mood: 'positive',
    messages: [
      { user: 'LurkKnight', text: 'on regarde ensemble le jumpscare' },
      { user: 'NovaFox', text: 'j\'peux pas regarder j\'ai peur' },
      { user: 'PixelMango', text: 't\'inquiète on est là' },
    ],
  },
  {
    id: 'channel-support',
    mood: 'positive',
    messages: [
      { user: 'ChillGoblin', text: 'force à la chaîne' },
      { user: 'EchoViewer', text: 'continue comme ça' },
    ],
  },
  {
    id: 'funny-time-flies',
    mood: 'funny',
    messages: [
      { user: 'NightOtter', text: 'déjà 20 min que je suis là ?' },
      { user: 'PurpleDuck', text: 'le temps passe vite sur ce live' },
    ],
  },
  {
    id: 'chat-cozy-talk',
    gameType: 'chat',
    mood: 'positive',
    messages: [
      { user: 'ChillGoblin', text: 'Just Chatting c\'est ma préférée' },
      { user: 'NovaFox', text: 'discussion chill comme d\'hab' },
      { user: 'EchoViewer', text: 'on papote tranquille' },
    ],
  },
  {
    id: 'action-hype-moment',
    gameType: 'action',
    mood: 'positive',
    messages: [
      { user: 'PixelMango', text: 'Action Arena c\'est intense' },
      { user: 'LurkKnight', text: 'w ce passage' },
      { user: 'CaptainFan', text: 'le skill est là' },
    ],
  },
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Délai entre conversations : 2 à 6 minutes */
export const getConversationDelay = () => 120000 + Math.random() * 240000;

/** Délai entre messages d'une même conversation : 1 à 4 s */
export const getMessageStepDelay = () => 1000 + Math.random() * 3000;

/**
 * @param {string} gameId
 * @param {number} ambiance
 * @param {string[]} recentIds
 */
export const pickConversation = (gameId, ambiance, recentIds = []) => {
  let pool = VIEWER_CONVERSATIONS.filter((c) => !recentIds.includes(c.id));
  if (pool.length === 0) pool = [...VIEWER_CONVERSATIONS];

  const gamePool = pool.filter((c) => !c.gameType || c.gameType === gameId);
  if (gamePool.length >= 6) pool = gamePool;

  if (ambiance < 40) {
    const tensePool = pool.filter((c) => c.mood === 'tense' || c.mood === 'neutral');
    if (tensePool.length >= 3 && Math.random() > 0.35) pool = tensePool;
  } else if (ambiance >= 70 && Math.random() > 0.5) {
    const positivePool = pool.filter((c) => c.mood === 'positive' || c.mood === 'funny');
    if (positivePool.length >= 3) pool = positivePool;
  }

  return pick(pool);
};

export const getConversationAmbianceBoost = (mood) => {
  if (mood === 'tense') return 1 + Math.random();
  if (mood === 'funny') return 2 + Math.random() * 2;
  return 2 + Math.random() * 3;
};
