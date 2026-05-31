import { pickUnique } from './chatMemory';
import {
  EXTRA_POSITIVE,
  EXTRA_TOXIC,
  EXTRA_BOT,
  EXTRA_HORROR,
  EXTRA_SURVIVAL,
  EXTRA_CHAT,
  EXTRA_ACTION,
  EXTRA_BRB,
  RETURNING_VIEWER,
} from './chatPhrases';

const USERS = [
  'PixelFan42', 'NoobMaster', 'LunaStream', 'GamerDu93', 'Zedrox_',
  'MimiPlays', 'DarkSoul77', 'Kev_in_live', 'StreamQueen', 'NewViewer_01',
  'xNightOwl', 'clip_hunter', 'lurker_99', 'pog_champ', 'first_timer',
  'ViewBot42', 'chill_viewer', 'midnight_owl', 'cozy_fan', 'retro_gamer',
];

const DONORS = [
  'ViewBot42', 'PixelFan', 'GenerousGuy', 'NightOwl_', 'SupportFan',
  'CryptoBro99', 'MerciMerci', 'TipMaster', 'LurkerRich', 'ClipSponsor',
];

export const POSITIVE = [
  'salut tout le monde',
  'je découvre la chaîne',
  'bonne vibe ici',
  'j\'aime bien ce stream',
  'ça chill fort',
  'petite commu mais bonne ambiance',
  'le gameplay est propre',
  'je reste un peu',
  'franchement sympa',
  'ça mérite plus de monde',
  'je vais follow je pense',
  'le live est posé',
  'on est bien ici',
  'la qualité est cool',
  'j\'aime bien l\'énergie',
  'ce passage était propre',
  'quelqu\'un clip ça',
  'pas mal du tout',
  'je repasserai sûrement',
  'le stream est agréable',
  'ça change des gros streamers',
  'petite découverte sympa',
  'continue comme ça',
  'le chat est petit mais cool',
  'je suis tombé ici par hasard',
  'ça fait plaisir de voir des petits streamers',
  'bonne ambiance ce soir',
  'j\'aime bien le choix du jeu',
  'ce moment était drôle',
  'propre le gameplay',
  'j\'adore ce genre de stream',
  'ça se regarde bien',
  'le son est correct',
  'le stream a du potentiel',
  'nouveau ici, salut',
  'je lurk tranquille',
  'force à la chaîne',
  'c\'est relax ici',
  'ça donne envie de rester',
  'pas besoin d\'être 500 pour avoir une bonne vibe',
  'le rythme est cool',
  'je mets le stream en fond',
  'bonne découverte',
  'j\'aime bien la direction de la chaîne',
  'le streamer est sous-coté',
  'ça mérite un raid un jour',
  'je vais partager à un pote',
  'yo',
  'coucou',
  'gg pour le stream',
  'nice',
  'respect',
  'bon live',
  'première fois ici',
  'petit stream cozy',
  'j\'me pose 2 min',
  'tranquille comme live',
  'stream agréable à regarder',
  ...EXTRA_POSITIVE,
];

export const TOXIC = [
  'dead chat',
  'personne regarde ça',
  'change de jeu sérieux',
  'c\'est lent là',
  'pas ouf',
  'ça manque de rythme',
  'tu devrais parler plus',
  'j\'ai vu mieux ailleurs',
  'pourquoi tu joues à ça ?',
  'le live est mou',
  'ça va percer quand ?',
  'bof le gameplay',
  'tu changes trop souvent de jeu',
  'je comprends pas la direction de la chaîne',
  'ça manque d\'identité',
  'le chat dort',
  'y\'a personne ici',
  'pas très pro tout ça',
  'je décroche un peu',
  'c\'est répétitif',
  'fais quelque chose',
  'trop calme',
  'le contenu part dans tous les sens',
  'je vais aller voir ailleurs',
  'pas convaincu',
  'ça manque d\'énergie',
  'le choix du jeu est bizarre',
  'encore ce jeu ?',
  'tu devrais préparer tes lives',
  'ça donne pas envie de follow',
  'le stream rame dans l\'ambiance',
  'on s\'ennuie un peu',
  'mauvais timing',
  'personne ne parle',
  'ça manque de punch',
  'je ne comprends pas le concept',
  'trop de changements',
  'ça fait amateur',
  'le live perd le fil',
  'pas sûr que ça marche',
  'stream nul',
  'c\'est ennuyant',
  'bof la session',
  'le rythme baisse',
  ...EXTRA_TOXIC,
];

export const BOT = [
  'followers gratuits ici',
  'boost ta chaîne maintenant',
  'viewers pas chers',
  'clique ici pour devenir affilié',
  'subs gratuits lien bio',
  'promotion stream instantanée',
  'achète 100 followers',
  'deviens célèbre en 24h',
  'raids automatiques disponibles',
  'bot viewers premium',
  'discord promo gratuit',
  'partenariat rapide ici',
  'mon site boost tes lives',
  'gagne des viewers sans effort',
  'service de croissance stream',
  'followers réels garantis',
  'packs viewers promo',
  'lien pour monétiser vite',
  'affiliation instantanée',
  'viens sur notre serveur promo',
  'outil secret pour streamers',
  'algorithme magique ici',
  'sponsor facile disponible',
  'augmente tes stats maintenant',
  'message sponsorisé non demandé',
  'cliquez ici pour gagner des followers',
  'promo viewers pas cher',
  'achète des subs maintenant',
  ...EXTRA_BOT,
];

export const HORROR = [
  'l\'ambiance de ce jeu est folle',
  'j\'aime trop les jeux d\'horreur',
  'ça va jumpscare je le sens',
  'la tension monte',
  'ce couloir est suspect',
  'non non va pas là-bas',
  'j\'ai sursauté',
  'ce jeu est parfait en live',
  'Horror Night me met trop mal à l\'aise',
  'j\'ai peur regarde ailleurs',
  'les jumpscares sont violents',
  'mon cœur va lâcher',
  ...EXTRA_HORROR,
];

export const SURVIVAL = [
  'Survival c\'est chill',
  'j\'aime bien les jeux de survie',
  'faut farmer maintenant',
  'la base prend forme',
  'ce genre de jeu est relaxant',
  'bonne vibe survie',
  'ça me donne envie d\'y jouer',
  'le craft est propre',
  'exploration satisfying',
  'mode survie best',
  ...EXTRA_SURVIVAL,
];

export const BRB = [
  'pause café ?',
  'je vais chercher à boire aussi',
  'reviens vite',
  'BRB gang',
  'on attend tranquillement',
  'je reste en lurk',
  'pause bien méritée',
  'le chat garde la maison',
  'ok on attend',
  'prends ton temps',
  ...EXTRA_BRB,
];

export const CHAT = [
  'Just Chatting c\'est chill',
  'discussion sympa',
  'j\'aime bien ce format',
  'on papote tranquille',
  'bonne vibe discussion',
  'le chat est actif',
  'questions pour le streamer ?',
  'ambiance cozy',
  'on discute de tout',
  'format discussion top',
  ...EXTRA_CHAT,
];

export const ACTION = [
  'Action Arena c\'est le feu',
  'gameplay intense là',
  'les combos sont propres',
  'w moment',
  'ce passage est insane',
  'le skill est là',
  'action non stop',
  'rythme de fou',
  'gg pour ce clutch',
  'l\'adrénaline monte',
  ...EXTRA_ACTION,
];

export { RETURNING_VIEWER };

const AMBIANCE_IMPROVED = [
  'Le chat se calme un peu.',
  'L\'ambiance redevient plus agréable.',
  'Les viewers reprennent une bonne vibe.',
  'La modération a fait du bien au chat.',
  'Le live respire un peu mieux.',
  'ça va mieux dans le chat là',
  'l\'ambiance se détend',
  'on respire enfin',
];

const GOAL_REACHED = [
  'objectif followers atteint gg',
  'la chaîne progresse nice',
  'on monte en puissance',
  'belle étape pour la commu',
  'continue comme ça la chaîne grandit',
];

const FEW_VIEWERS = [
  'salut',
  'yo',
  'coucou',
  'hello',
  'hey',
  'première fois ici',
  'hein c\'est live ?',
  'petit stream today',
];

const VIEWERS_RISING = [
  'on monte là',
  'de plus en plus de monde',
  'on est de plus en plus nombreux',
];

const LOW_ENERGY = [
  'tu fatigues non ?',
  'petite pause peut-être ?',
  'le rythme baisse un peu',
  'respire un coup',
];

const CALM_STREAM = [
  'le chat est calme aujourd\'hui',
  'petite commu mais bonne vibe',
  'ambiance chill',
  'moment zen',
];

const DON_REACTIONS = [
  'merci pour le don !',
  'généreux',
  'respect pour le soutien',
  'don de qualité',
];

const FOLLOWER_REACTIONS = [
  'bienvenue les nouveaux',
  'new follower nice',
  'la commu grandit',
  'encore un follower gg',
];

const LOYALTY_LOSS = [
  'Certains viewers semblent perdus par les changements de jeu.',
  'Quelques followers ont quitté la chaîne.',
  'Le public aime bien quand la ligne éditoriale reste claire.',
];

const MOD_HINTS = [
  'c\'est quoi ce spam ?',
  'encore un bot mdrr',
  'hmm message chelou là',
  'quelqu\'un modère ?',
  'bizarre ce message',
];

const GAME_SWITCH = [
  'ah il change de contenu',
  'ok nouveau jeu',
  'curieux de voir la suite',
  'nice le switch',
];

const START = ['c\'est parti', 'yo le stream', 'enfin live', 'let\'s go', 'salut tout le monde'];
const END = ['à plus', 'bon stream merci', 'reviens vite', 'ciao', 'belle session'];

const DON_AMOUNTS = [1, 2, 2, 3, 5, 5, 10];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const randomUser = (exclude = []) => {
  const available = USERS.filter((u) => !exclude.includes(u));
  return pick(available.length > 0 ? available : USERS);
};
export const pickCasualGreeting = () => pick(FEW_VIEWERS);
export const randomDonor = () => pick(DONORS);
export const randomDonAmount = () => pick(DON_AMOUNTS);

export const pickMessageForType = (type, recentTexts = []) => {
  if (type === 'bot') return pickUnique(BOT, recentTexts);
  if (type === 'troll' || type === 'toxic') return pickUnique(TOXIC, recentTexts);
  return pickUnique(TOXIC, recentTexts);
};

export const pickReturningViewerMessage = (recentTexts = []) =>
  pickUnique(RETURNING_VIEWER, recentTexts);

export const formatDonChat = (donor, amount) =>
  pick([
    `Nouveau don de ${donor} : ${amount}€`,
    `${donor} a donné ${amount}€ !`,
  ]);

export const formatDonOverlay = (donor, amount) =>
  pick([`${donor} a donné ${amount}€ !`, `Don de ${amount}€ — ${donor}`]);

export const getChatInterval = (viewers, streamDurationSec = 0) => {
  let base;
  if (viewers === 0) base = 25000;
  else if (viewers === 1) base = 18000;
  else if (viewers === 2) base = 14000;
  else if (viewers >= 40) base = 2800;
  else if (viewers >= 20) base = 3800;
  else if (viewers >= 8) base = 5500;
  else if (viewers >= 3) base = 8000;
  else base = 11000;

  if (streamDurationSec < 120) base *= 1.65;
  return base + Math.random() * base * 0.9;
};

export const getChatChance = (viewers, ambiance = 80, streamDurationSec = 0) => {
  if (viewers === 0) return 0;

  let chance;
  if (viewers === 1) chance = 0.07;
  else if (viewers === 2) chance = 0.12;
  else if (viewers >= 40) chance = 0.78;
  else if (viewers >= 20) chance = 0.65;
  else if (viewers >= 8) chance = 0.52;
  else if (viewers >= 3) chance = 0.32;
  else chance = 0.22;

  if (streamDurationSec < 180) chance *= 0.55;
  if (ambiance < 40) chance *= 1.08;
  return Math.min(chance, 0.85);
};

const channelMessages = (name) => [
  `je découvre ${name} aujourd'hui`,
  `${name} mérite plus de viewers`,
  `la vibe de ${name} est cool`,
  `j'aime bien ${name}`,
  `force à ${name}`,
];

/** @param {{ viewers: number, energy: number, gameId: string, viewersRising: boolean, channelName?: string, ambiance?: number, streamDurationSec?: number, recentTexts?: string[] }} ctx */
export const randomChatMessage = (ctx) => {
  const {
    viewers,
    energy,
    gameId,
    viewersRising,
    channelName,
    ambiance = 80,
    streamDurationSec = 0,
    recentTexts = [],
  } = ctx;

  const earlyStream = streamDurationSec < 180;

  if (ambiance < 30 && Math.random() > 0.55) return pickUnique(TOXIC, recentTexts);
  if (ambiance < 45 && Math.random() > 0.72) return pickUnique(TOXIC, recentTexts);

  const pool = [...POSITIVE];

  if (earlyStream && Math.random() > 0.55) pool.push(...FEW_VIEWERS);
  if (channelName && Math.random() > 0.55) pool.push(...channelMessages(channelName));
  if (viewers <= 3) pool.push(...FEW_VIEWERS);
  else if (viewersRising && Math.random() > 0.5) pool.push(...VIEWERS_RISING);
  if (energy < 25 && Math.random() > 0.6) pool.push(...LOW_ENERGY);

  if (gameId === 'horror' && Math.random() > 0.5) return pickUnique(HORROR, recentTexts);
  if (gameId === 'survival' && Math.random() > 0.5) return pickUnique(SURVIVAL, recentTexts);
  if (gameId === 'chat' && Math.random() > 0.5) return pickUnique(CHAT, recentTexts);
  if (gameId === 'action' && Math.random() > 0.5) return pickUnique(ACTION, recentTexts);
  if (gameId === 'brb' && Math.random() > 0.45) return pickUnique(BRB, recentTexts);

  if (gameId === 'horror') pool.push(...HORROR);
  if (gameId === 'survival') pool.push(...SURVIVAL);
  if (gameId === 'chat') pool.push(...CHAT);
  if (gameId === 'action') pool.push(...ACTION);
  if (gameId === 'brb') pool.push(...BRB);

  return pickUnique(pool, recentTexts);
};

export const donReactionMessage = () => pick(DON_REACTIONS);
export const followerReactionMessage = () => pick(FOLLOWER_REACTIONS);
export const loyaltyLossMessage = () => pick(LOYALTY_LOSS);
export const ambianceImprovedMessage = () => pick(AMBIANCE_IMPROVED);
export const chatHealthImprovedMessage = ambianceImprovedMessage;
export const modHintMessage = () => pick(MOD_HINTS);
export const goalReachedChatMessage = (label) =>
  pick(GOAL_REACHED) + ` (${label})`;

export const startMessage = () => pick(START);
export const endMessage = () => pick(END);
export const gameSwitchMessage = () => pick(GAME_SWITCH);

export const affiliationMessage = () =>
  pick([
    'Félicitations, tu es affilié ! Les dons sont activés.',
    '100 followers ! Bienvenue dans le club des affiliés.',
  ]);

export const makeMessage = (text, user = randomUser(), type = 'normal') => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  user,
  text,
  type,
  time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
});

export const makeDonChatMessage = (donor, amount) =>
  makeMessage(formatDonChat(donor, amount), donor, 'don');

export const getSummaryMessage = (
  followersGained,
  peakViewers,
  subsGained,
  moneyEarned,
  isAffiliated,
  totalFollowers,
  gameSwitchCount,
  followersLostToSwitches,
  adStats = {},
  commImpact = ''
) => {
  if (adStats.adsPlayed >= 3 && adStats.adViewersLost >= 3) {
    return 'Trop de pubs ont cassé le rythme. Les viewers ont préféré partir.';
  }
  if (followersLostToSwitches >= 2 || gameSwitchCount >= 5) {
    return 'Ta communauté semble préférer une direction plus claire.';
  }
  if (commImpact && followersGained > 0) {
    return `La communication a porté ses fruits. ${commImpact}`;
  }
  if (!isAffiliated && followersGained > 0) {
    return `Bonne progression ! Plus que ${Math.max(0, 100 - totalFollowers)} followers avant l'affiliation.`;
  }
  if (adStats.adMoneyEarned >= 3 && isAffiliated) {
    return 'Les pubs ont rapporté un peu d\'argent, mais attention à ne pas en abuser.';
  }
  if (moneyEarned >= 5 && isAffiliated) {
    return 'Des dons sont arrivés pendant le live. L\'affiliation commence à payer.';
  }
  if (subsGained >= 1 && peakViewers >= 15) {
    return 'Session mémorable ! Un abonné et une belle montée en viewers.';
  }
  if (followersGained >= 3) {
    return 'Excellent stream. La communauté grandit petit à petit.';
  }
  if (followersGained >= 1) {
    return 'Quelques nouvelles têtes curieuses sont passées par ici.';
  }
  return 'Session correcte. Repose-toi et prépare le prochain live.';
};

export const getDonationDelay = () => 40000 + Math.random() * 80000;
