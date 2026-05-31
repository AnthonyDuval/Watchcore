import { useCallback, useEffect, useRef, useState } from 'react';
import CreatorDashboard from './components/CreatorDashboard';
import GameSelector from './components/GameSelector';
import StreamAlertOverlay from './components/StreamAlertOverlay';
import StreamEventOverlay from './components/StreamEventOverlay';
import LiveStreamScene from './components/LiveStreamScene';
import AdBreakOverlay from './components/AdBreakOverlay';
import {
  loadChannelName,
  LOYALTY_WINDOW_MS,
  rollFollowerLoss,
  clearChannelName,
  saveChannelName as persistChannelName,
  validateChannelName,
} from './data/channel';
import {
  AFFILIATION_THRESHOLD,
  DEFAULT_GAME,
  GAME_COOLDOWN_SEC,
  GAMES,
} from './data/games';
import {
  affiliationMessage,
  donReactionMessage,
  formatDonOverlay,
  gameSwitchMessage,
  getChatChance,
  getChatInterval,
  getDonationDelay,
  getSummaryMessage,
  loyaltyLossMessage,
  makeDonChatMessage,
  makeMessage,
  modHintMessage,
  pickMessageForType,
  randomChatMessage,
  randomDonAmount,
  randomDonor,
  randomUser,
  pickCasualGreeting,
  pickReturningViewerMessage,
} from './data/chatMessages';
import { rememberChatText } from './data/chatMemory';
import {
  AD_COOLDOWN_SEC,
  calcAdImpact,
  getAdTierLabel,
  pickAdChatMessage,
} from './data/ads';
import {
  COMM_OPTIONS,
  createPromotionBoost,
  estimateCommImpact,
} from './data/communication';
import { CHANNEL_GOALS } from './data/goals';
import {
  CHAT_AMBIANCE_INITIAL,
  createProblematicViewerOfType,
  formatBanSystemMessage,
  DELETED_MESSAGE_TEXT,
  getAmbianceClass,
  getAmbianceLabel,
  getBanAmbianceBoost,
  getAmbianceDrain,
  getSpawnChance,
  getSpawnDelay,
  pickSpawnType,
  rollBanViewerLoss,
  RAPID_BAN_WINDOW_MS,
} from './data/moderation';
import {
  ALERT_DURATION_MS,
  createStreamAlert,
  pickFollowGreeting,
  pickSubGreeting,
} from './data/streamAlerts';
import {
  getConversationAmbianceBoost,
  getConversationDelay,
  getMessageStepDelay,
  pickConversation,
} from './data/viewerConversations';
import {
  createRaidEvent,
  getStreamEventCheckDelay,
  pickClipMessage,
  pickHypeChatMessage,
  pickIdentityMessage,
  pickStayGameMessage,
  pickStreamEventType,
} from './data/streamEvents';
import {
  buildRegularConversation,
  canBecomeRegular,
  getCommunityLabel,
  getLoyaltyScore,
  getRegularChatBoost,
  getRegularConversationDelay,
  getToxicDrainMultiplier,
  getRegularStabilityBoost,
  pickRegularChatter,
  pickRegularDefense,
  pickRegularMessage,
  pickRegularWelcome,
} from './data/regularViewers';

const INITIAL = {
  followers: 0,
  viewers: 0,
  subscribers: 0,
  money: 0,
  energy: 100,
};

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const pad = (n) => n.toString().padStart(2, '0');

const formatDuration = (seconds) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
};

function ChannelModal({ input, onInput, onSubmit, error, isEdit }) {
  return (
    <div className="welcome-overlay">
      <div className="welcome-modal">
        <span className="welcome-modal__logo">WatchCore</span>
        {!isEdit && (
          <>
            <p className="welcome-modal__line">Bonjour et bienvenue sur notre plateforme de streaming.</p>
            <p className="welcome-modal__question">Quel est le nom de votre chaîne ?</p>
          </>
        )}
        {isEdit && (
          <p className="welcome-modal__question">Modifier le nom de votre chaîne</p>
        )}
        <input
          type="text"
          className="welcome-modal__input"
          value={input}
          onChange={(e) => onInput(e.target.value)}
          placeholder="Ex : CaptainLive"
          maxLength={24}
          autoFocus
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
        />
        {error && <p className="welcome-modal__error">{error}</p>}
        <button type="button" className="dash-btn dash-btn--primary welcome-modal__btn" onClick={onSubmit}>
          {isEdit ? 'Enregistrer' : 'Créer ma chaîne'}
        </button>
      </div>
    </div>
  );
}

function ResetConfirmModal({ onCancel, onConfirm }) {
  return (
    <div className="reset-overlay">
      <div className="reset-modal">
        <h2 className="reset-modal__title">Créer une nouvelle chaîne ?</h2>
        <p className="reset-modal__intro">
          Cette action supprimera toute votre progression actuelle :
        </p>
        <ul className="reset-modal__list">
          <li>followers</li>
          <li>viewers</li>
          <li>affiliation</li>
          <li>argent</li>
          <li>historique</li>
          <li>ambiance du chat</li>
          <li>progression de chaîne</li>
        </ul>
        <p className="reset-modal__irreversible">Cette action est irréversible.</p>
        <div className="reset-modal__actions">
          <button type="button" className="dash-btn reset-modal__btn--cancel" onClick={onCancel}>
            Annuler
          </button>
          <button type="button" className="dash-btn reset-modal__btn--confirm" onClick={onConfirm}>
            Confirmer la suppression
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [channelName, setChannelName] = useState('');
  const [showChannelModal, setShowChannelModal] = useState(false);
  const [channelInput, setChannelInput] = useState('');
  const [channelError, setChannelError] = useState('');
  const [isEditChannel, setIsEditChannel] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const [stats, setStats] = useState(INITIAL);
  const [live, setLive] = useState(false);
  const [gameId, setGameId] = useState(DEFAULT_GAME.id);
  const [messages, setMessages] = useState([]);
  const [duration, setDuration] = useState(0);
  const [summary, setSummary] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [gameCooldown, setGameCooldown] = useState(0);
  const [donOverlay, setDonOverlay] = useState(null);
  const [chatAmbiance, setChatAmbiance] = useState(CHAT_AMBIANCE_INITIAL);
  const [problematicViewers, setProblematicViewers] = useState([]);
  const [bannedUsers, setBannedUsers] = useState([]);
  const [streamAlertQueue, setStreamAlertQueue] = useState([]);
  const [activeStreamAlert, setActiveStreamAlert] = useState(null);
  const [recentEvents, setRecentEvents] = useState([]);
  const [regularViewers, setRegularViewers] = useState([]);
  const [recentRegulars, setRecentRegulars] = useState([]);
  const [immersiveOverlay, setImmersiveOverlay] = useState(null);
  const [adBreak, setAdBreak] = useState(null);
  const [adCooldown, setAdCooldown] = useState(0);
  const [promotionBoost, setPromotionBoost] = useState(null);
  const [lastCommAction, setLastCommAction] = useState(null);

  const chatRef = useRef(null);
  const videoRef = useRef(null);
  const statsRef = useRef(stats);
  const liveRef = useRef(live);
  const durationRef = useRef(duration);
  const chatAmbianceRef = useRef(chatAmbiance);
  const problematicRef = useRef(problematicViewers);
  const bannedUsersRef = useRef(bannedUsers);
  const prevFollowersGoalRef = useRef(INITIAL.followers);
  const prevStatsRef = useRef({
    followers: INITIAL.followers,
    viewers: INITIAL.viewers,
    subscribers: 0,
  });
  const prevViewersRef = useRef(INITIAL.viewers);
  const wasAffiliatedRef = useRef(false);
  const sessionRef = useRef({
    startFollowers: 0,
    startSubs: 0,
    startMoney: 0,
    peakViewers: 0,
    gameSwitchCount: 0,
    followersLostToSwitches: 0,
    adsPlayed: 0,
    adMoneyEarned: 0,
    adViewersLost: 0,
    commAtStart: null,
  });
  const loyaltyRef = useRef({ recentSwitches: [] });
  const recentBansRef = useRef([]);
  const donOverlayTimerRef = useRef(null);
  const firstViewerTimerRef = useRef(null);
  const recentAlertUsersRef = useRef([]);
  const conversationActiveRef = useRef(false);
  const conversationTimersRef = useRef([]);
  const recentConversationIdsRef = useRef([]);
  const regularViewersRef = useRef([]);
  const viewerProfilesRef = useRef({});
  const followedUsernamesRef = useRef(new Set());
  const currentStreamIdRef = useRef(0);
  const immersiveOverlayTimerRef = useRef(null);
  const recentChatMessagesRef = useRef([]);
  const promotionBoostRef = useRef(null);
  const adBreakPendingRef = useRef(null);
  const adCooldownTimerRef = useRef(null);

  statsRef.current = stats;
  liveRef.current = live;
  durationRef.current = duration;
  chatAmbianceRef.current = chatAmbiance;
  problematicRef.current = problematicViewers;
  bannedUsersRef.current = bannedUsers;
  regularViewersRef.current = regularViewers;
  promotionBoostRef.current = promotionBoost;

  const game = GAMES.find((g) => g.id === gameId) ?? DEFAULT_GAME;
  const isAffiliated = stats.followers >= AFFILIATION_THRESHOLD;
  const ready = hydrated && channelName.length > 0;

  useEffect(() => {
    const saved = loadChannelName();
    if (saved) {
      setChannelName(saved);
      setShowChannelModal(false);
    } else {
      setShowChannelModal(true);
    }
    setHydrated(true);
  }, []);

  const SYSTEM_CHAT_USERS = ['Modération', 'WatchCore'];

  const logStreamEvent = useCallback((type, label) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      label,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };
    setRecentEvents((prev) => [entry, ...prev].slice(0, 5));
  }, []);

  const showImmersiveOverlay = useCallback((text, variant) => {
    const id = Date.now();
    setImmersiveOverlay({ id, text, variant });
    if (immersiveOverlayTimerRef.current) clearTimeout(immersiveOverlayTimerRef.current);
    immersiveOverlayTimerRef.current = setTimeout(() => {
      setImmersiveOverlay((cur) => (cur?.id === id ? null : cur));
    }, 4500);
  }, []);

  const pushChat = useCallback((text, user, type = 'normal') => {
    const name = user ?? '';
    if (name && !SYSTEM_CHAT_USERS.includes(name) && bannedUsersRef.current.includes(name)) {
      return;
    }
    setMessages((prev) => [...prev.slice(-80), makeMessage(text, user, type)]);
    if (text && type !== 'deleted' && type !== 'system') {
      rememberChatText(recentChatMessagesRef, text);
    }
    if (name && !SYSTEM_CHAT_USERS.includes(name) && type !== 'deleted') {
      processViewerMessageRef.current?.(name);
    }
  }, []);

  const processViewerMessageRef = useRef(null);

  const promoteToRegular = useCallback(
    (username) => {
      if (regularViewersRef.current.includes(username)) return;

      const next = [...regularViewersRef.current, username];
      regularViewersRef.current = next;
      setRegularViewers(next);
      setRecentRegulars((prev) => [
        {
          username,
          time: new Date().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
        ...prev,
      ].slice(0, 5));
      logStreamEvent('regular', `${username} devient habitué`);

      setTimeout(() => {
        if (!liveRef.current) return;
        pushChat(
          pickRegularWelcome(recentChatMessagesRef.current),
          username,
          'normal'
        );
      }, 700 + Math.random() * 900);
    },
    [logStreamEvent, pushChat]
  );

  const processViewerMessage = useCallback(
    (username) => {
      if (
        !username
        || SYSTEM_CHAT_USERS.includes(username)
        || bannedUsersRef.current.includes(username)
        || regularViewersRef.current.includes(username)
      ) {
        return;
      }

      const streamId = currentStreamIdRef.current;
      const profiles = viewerProfilesRef.current;
      const profile = profiles[username] || { messageCount: 0, streamIds: [] };

      profile.messageCount += 1;
      if (!profile.streamIds.includes(streamId)) {
        profile.streamIds = [...profile.streamIds, streamId];
      }
      profiles[username] = profile;

      if (canBecomeRegular(username, profile, followedUsernamesRef.current)) {
        promoteToRegular(username);
      }
    },
    [promoteToRegular]
  );

  processViewerMessageRef.current = processViewerMessage;

  const addToast = useCallback((text) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev.slice(-3), { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const patch = useCallback((fn) => {
    setStats((prev) => {
      const next = fn(prev);
      next.energy = clamp(next.energy, 0, 100);
      next.viewers = Math.max(0, next.viewers);
      next.followers = Math.max(0, next.followers);
      next.subscribers = Math.max(0, next.subscribers);
      if (next.followers < AFFILIATION_THRESHOLD) next.money = 0;
      else next.money = Math.max(0, next.money);
      return next;
    });
  }, []);

  const adjustChatAmbiance = useCallback((delta) => {
    setChatAmbiance((h) => clamp(h + delta, 0, 100));
  }, []);

  const handleChannelSubmit = () => {
    if (!validateChannelName(channelInput)) {
      setChannelError('Nom invalide (2–24 caractères, non vide, nom réservé interdit).');
      return;
    }
    if (!persistChannelName(channelInput)) {
      setChannelError('Impossible de sauvegarder le nom.');
      return;
    }
    setChannelName(channelInput.trim());
    setChannelError('');
    setShowChannelModal(false);
    setIsEditChannel(false);
  };

  const openEditChannel = () => {
    setChannelInput(channelName);
    setChannelError('');
    setIsEditChannel(true);
    setShowChannelModal(true);
  };

  const clearFirstViewerTimer = useCallback(() => {
    if (firstViewerTimerRef.current) {
      clearTimeout(firstViewerTimerRef.current);
      firstViewerTimerRef.current = null;
    }
  }, []);

  const enqueueStreamAlert = useCallback((type) => {
    const recent = recentAlertUsersRef.current.slice(-8);
    const blocked = [...recent, ...bannedUsersRef.current];
    const alert = createStreamAlert(type, blocked);
    recentAlertUsersRef.current = [...recent, alert.username].slice(-12);
    setStreamAlertQueue((q) => [...q, alert]);
    return alert;
  }, []);

  const clearStreamAlerts = useCallback(() => {
    setStreamAlertQueue([]);
    setActiveStreamAlert(null);
    recentAlertUsersRef.current = [];
  }, []);

  const clearConversationTimers = useCallback(() => {
    conversationTimersRef.current.forEach(clearTimeout);
    conversationTimersRef.current = [];
    conversationActiveRef.current = false;
  }, []);

  const playConversation = useCallback(
    (conversation) => {
      if (conversationActiveRef.current || !liveRef.current) return;
      conversationActiveRef.current = true;

      let cumulativeDelay = 0;
      conversation.messages.forEach((msg, index) => {
        if (index > 0) cumulativeDelay += getMessageStepDelay();

        const timer = setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(msg.text, msg.user, 'normal');

          if (index === conversation.messages.length - 1) {
            adjustChatAmbiance(getConversationAmbianceBoost(conversation.mood));
            conversationActiveRef.current = false;
          }
        }, cumulativeDelay);

        conversationTimersRef.current.push(timer);
      });
    },
    [pushChat, adjustChatAmbiance]
  );

  const performFullReset = useCallback(() => {
    if (donOverlayTimerRef.current) {
      clearTimeout(donOverlayTimerRef.current);
      donOverlayTimerRef.current = null;
    }
    clearFirstViewerTimer();
    clearConversationTimers();

    clearChannelName();

    sessionRef.current = {
      startFollowers: 0,
      startSubs: 0,
      startMoney: 0,
      peakViewers: 0,
      gameSwitchCount: 0,
      followersLostToSwitches: 0,
      adsPlayed: 0,
      adMoneyEarned: 0,
      adViewersLost: 0,
      commAtStart: null,
    };
    loyaltyRef.current = { recentSwitches: [] };
    recentBansRef.current = [];
    prevFollowersGoalRef.current = INITIAL.followers;
    prevStatsRef.current = {
      followers: INITIAL.followers,
      viewers: INITIAL.viewers,
      subscribers: 0,
    };
    prevViewersRef.current = INITIAL.viewers;
    wasAffiliatedRef.current = false;

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }

    setChannelName('');
    setChannelInput('');
    setChannelError('');
    setIsEditChannel(false);
    setStats(INITIAL);
    setLive(false);
    setGameId(DEFAULT_GAME.id);
    setMessages([]);
    setDuration(0);
    setSummary(null);
    setToasts([]);
    setGameCooldown(0);
    setDonOverlay(null);
    setChatAmbiance(CHAT_AMBIANCE_INITIAL);
    setProblematicViewers([]);
    setBannedUsers([]);
    setRecentEvents([]);
    setRegularViewers([]);
    setRecentRegulars([]);
    regularViewersRef.current = [];
    viewerProfilesRef.current = {};
    followedUsernamesRef.current = new Set();
    currentStreamIdRef.current = 0;
    setImmersiveOverlay(null);
    setAdBreak(null);
    setAdCooldown(0);
    setPromotionBoost(null);
    setLastCommAction(null);
    recentChatMessagesRef.current = [];
    promotionBoostRef.current = null;
    adBreakPendingRef.current = null;
    setShowChannelModal(true);
    clearStreamAlerts();
    recentConversationIdsRef.current = [];
  }, [clearStreamAlerts, clearFirstViewerTimer, clearConversationTimers]);

  const handleResetConfirm = () => {
    setShowResetConfirm(false);
    setIsResetting(true);

    setTimeout(() => {
      performFullReset();
    }, 700);

    setTimeout(() => {
      setIsResetting(false);
    }, 2000);
  };

  const showDonOverlay = useCallback((text) => {
    const id = Date.now();
    setDonOverlay({ id, text });
    if (donOverlayTimerRef.current) clearTimeout(donOverlayTimerRef.current);
    donOverlayTimerRef.current = setTimeout(() => {
      setDonOverlay((cur) => (cur?.id === id ? null : cur));
    }, 4000 + Math.random() * 2000);
  }, []);

  const applyFollowerLoss = useCallback(
    (loss) => {
      if (loss <= 0) return;
      patch((s) => ({ ...s, followers: Math.max(0, s.followers - loss) }));
      sessionRef.current.followersLostToSwitches += loss;
      addToast(`-${loss} follower${loss > 1 ? 's' : ''}`);
      pushChat(loyaltyLossMessage(), randomUser(bannedUsersRef.current), 'normal');
      logStreamEvent('follow_loss', `-${loss} follower${loss > 1 ? 's' : ''}`);
    },
    [patch, addToast, pushChat, logStreamEvent]
  );

  const applyViewerLoss = useCallback(
    (loss) => {
      if (loss <= 0) return;
      patch((s) => ({ ...s, viewers: Math.max(0, s.viewers - loss) }));
      addToast(`-${loss} viewer${loss > 1 ? 's' : ''}`);
    },
    [patch, addToast]
  );

  const handleGameSwitchLoyalty = useCallback(() => {
    if (!liveRef.current) return;

    const now = Date.now();
    loyaltyRef.current.recentSwitches = loyaltyRef.current.recentSwitches.filter(
      (t) => now - t < LOYALTY_WINDOW_MS
    );
    loyaltyRef.current.recentSwitches.push(now);

    sessionRef.current.gameSwitchCount += 1;
    const count = loyaltyRef.current.recentSwitches.length;
    const loss = rollFollowerLoss(count);
    applyFollowerLoss(loss);
  }, [applyFollowerLoss]);

  const spawnProblematicViewer = useCallback(() => {
    if (!liveRef.current || problematicRef.current.length >= 6) return;

    const unbannedBots = problematicRef.current.filter((v) => v.type === 'bot').length;
    const type = pickSpawnType(chatAmbianceRef.current, unbannedBots);
    const used = [
      ...problematicRef.current.map((v) => v.username),
      ...bannedUsersRef.current,
    ];
    const recent = recentChatMessagesRef.current;
    const messagePicker = (msgType) => pickMessageForType(msgType, recent);
    const pv = createProblematicViewerOfType(type, used, messagePicker);
    if (!pv) return;

    const msgType = pv.type === 'bot' ? 'bot' : 'toxic';

    setProblematicViewers((prev) => [...prev, pv]);
    pushChat(pv.message, pv.username, msgType);
    const regularCount = regularViewersRef.current.length;
    adjustChatAmbiance(-getAmbianceDrain(pv.type) * getToxicDrainMultiplier(regularCount));

    if (
      regularCount > 0
      && (pv.type === 'toxic' || pv.type === 'troll')
      && chatAmbianceRef.current < 55
      && Math.random() > 0.35
    ) {
      const defender = pickRegularChatter(regularViewersRef.current, bannedUsersRef.current);
      if (defender) {
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(
            pickRegularDefense(recentChatMessagesRef.current),
            defender,
            'normal'
          );
          adjustChatAmbiance(2 + Math.random() * 2);
        }, 1400 + Math.random() * 1600);
      }
    }

    if (Math.random() > 0.5) {
      pushChat(modHintMessage(), randomUser(bannedUsersRef.current), 'normal');
    }
  }, [adjustChatAmbiance, pushChat]);

  const banViewer = useCallback(
    (id) => {
      const viewer = problematicRef.current.find((v) => v.id === id);
      if (!viewer) return;

      const { username } = viewer;

      setBannedUsers((prev) => {
        if (prev.includes(username)) return prev;
        const next = [...prev, username];
        bannedUsersRef.current = next;
        return next;
      });

      setMessages((prev) =>
        prev.map((m) =>
          m.user === username
            ? { ...m, text: DELETED_MESSAGE_TEXT, type: 'deleted' }
            : m
        )
      );

      setProblematicViewers((prev) => prev.filter((v) => v.id !== id));
      pushChat(formatBanSystemMessage(username), 'Modération', 'system');

      const boost = getBanAmbianceBoost(viewer.type);
      adjustChatAmbiance(boost);

      const now = Date.now();
      recentBansRef.current = [
        ...recentBansRef.current.filter((t) => now - t < RAPID_BAN_WINDOW_MS),
        now,
      ];
      applyViewerLoss(rollBanViewerLoss(recentBansRef.current.length));
      logStreamEvent('ban', `${username} banni`);
    },
    [pushChat, adjustChatAmbiance, applyViewerLoss, logStreamEvent]
  );

  const triggerDonation = useCallback(() => {
    if (statsRef.current.followers < AFFILIATION_THRESHOLD || !liveRef.current) return;

    const donor = randomDonor();
    const amount = randomDonAmount();

    patch((s) => ({ ...s, money: s.money + amount }));

    const donMsg = makeDonChatMessage(donor, amount);
    setMessages((prev) => [...prev.slice(-80), donMsg]);
    showDonOverlay(formatDonOverlay(donor, amount));
    logStreamEvent('don', `Don de ${amount.toFixed(2)} € — ${donor}`);

    setTimeout(() => {
      if (liveRef.current) pushChat(donReactionMessage(), randomUser(bannedUsersRef.current), 'normal');
    }, 800 + Math.random() * 1200);
  }, [patch, pushChat, showDonOverlay, logStreamEvent]);

  const triggerBotSpamEvent = useCallback(() => {
    const used = [
      ...problematicRef.current.map((v) => v.username),
      ...bannedUsersRef.current,
    ];
    const recent = recentChatMessagesRef.current;
    const messagePicker = (msgType) => pickMessageForType(msgType, recent);
    const pv = createProblematicViewerOfType('bot', used, messagePicker);
    if (!pv) return;

    const spamTexts = [
      pv.message,
      pickMessageForType('bot', recent),
      pickMessageForType('bot', recent),
    ].slice(0, 2 + Math.floor(Math.random() * 2));

    setProblematicViewers((prev) => [...prev, pv]);
    adjustChatAmbiance(-getAmbianceDrain('bot') * spamTexts.length);

    spamTexts.forEach((text, i) => {
      setTimeout(() => {
        if (!liveRef.current) return;
        pushChat(text, pv.username, 'bot');
      }, i * (900 + Math.random() * 1400));
    });

    logStreamEvent('bot_spam', `Spam de ${pv.username}`);
  }, [pushChat, adjustChatAmbiance, logStreamEvent]);

  const triggerStreamEvent = useCallback(
    (eventType) => {
      if (!liveRef.current) return;

      switch (eventType) {
        case 'raid': {
          const raid = createRaidEvent();
          patch((s) => ({ ...s, viewers: s.viewers + raid.count }));
          showImmersiveOverlay(raid.overlayText, 'raid');
          pushChat(`bienvenue ${raid.leader} !`, raid.leader, 'normal');
          addToast(`+${raid.count} viewers (mini raid)`);
          logStreamEvent('raid', raid.overlayText);
          adjustChatAmbiance(2 + Math.random() * 2);
          break;
        }
        case 'clip': {
          pushChat(
            pickClipMessage(recentChatMessagesRef.current),
            randomUser(bannedUsersRef.current),
            'normal'
          );
          logStreamEvent('clip', 'Moment clipé dans le chat');
          if (Math.random() > 0.5) {
            patch((s) => ({ ...s, followers: s.followers + 1 }));
          }
          break;
        }
        case 'stay_game': {
          pushChat(
            pickStayGameMessage(recentChatMessagesRef.current),
            randomUser(bannedUsersRef.current),
            'normal'
          );
          if (Math.random() > 0.55) {
            setTimeout(() => {
              if (liveRef.current) {
                pushChat(
                  pickStayGameMessage(recentChatMessagesRef.current),
                  randomUser(bannedUsersRef.current),
                  'normal'
                );
              }
            }, 2000 + Math.random() * 2000);
          }
          logStreamEvent('stay_game', 'Le chat demande de rester sur le jeu');
          break;
        }
        case 'hype': {
          showImmersiveOverlay('Moment HYPE !', 'hype');
          pushChat(
            pickHypeChatMessage(recentChatMessagesRef.current),
            randomUser(bannedUsersRef.current),
            'normal'
          );
          logStreamEvent('hype', 'Moment hype sur le stream');
          adjustChatAmbiance(3 + Math.random() * 2);
          break;
        }
        case 'bot_spam':
          triggerBotSpamEvent();
          break;
        default:
          break;
      }
    },
    [
      patch,
      pushChat,
      addToast,
      showImmersiveOverlay,
      logStreamEvent,
      adjustChatAmbiance,
      triggerBotSpamEvent,
    ]
  );

  const applyAdBreakEnd = useCallback(
    (impact) => {
      sessionRef.current.adsPlayed += 1;
      sessionRef.current.adMoneyEarned += impact.money;
      sessionRef.current.adViewersLost += impact.viewersLost;

      patch((s) => ({
        ...s,
        money: s.money + impact.money,
        viewers: Math.max(0, s.viewers - impact.viewersLost),
      }));
      adjustChatAmbiance(impact.ambianceDelta);
      setAdCooldown(AD_COOLDOWN_SEC);

      const adsPlayed = sessionRef.current.adsPlayed;
      const reactionCount = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < reactionCount; i += 1) {
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(
            pickAdChatMessage(adsPlayed, recentChatMessagesRef.current),
            randomUser(bannedUsersRef.current),
            'normal'
          );
        }, 400 + i * (1200 + Math.random() * 1800));
      }

      addToast(`Pub terminée · +${impact.money.toFixed(2)} € (${getAdTierLabel(impact.tier)})`);
      logStreamEvent('ad', `Pub +${impact.money.toFixed(2)} €`);
      adBreakPendingRef.current = null;
    },
    [patch, adjustChatAmbiance, pushChat, addToast, logStreamEvent]
  );

  const launchAd = useCallback(() => {
    if (
      !liveRef.current
      || statsRef.current.followers < AFFILIATION_THRESHOLD
      || adBreak
      || adCooldown > 0
      || adBreakPendingRef.current
    ) {
      return;
    }

    const impact = calcAdImpact(
      statsRef.current.viewers,
      sessionRef.current.adsPlayed,
      regularViewersRef.current.length
    );
    adBreakPendingRef.current = impact;
    setAdBreak({ secondsLeft: impact.duration, total: impact.duration });
  }, [adBreak, adCooldown]);

  const investCommunication = useCallback(
    (optionId) => {
      const option = COMM_OPTIONS.find((o) => o.id === optionId);
      if (!option) return;

      if (statsRef.current.money < option.cost) {
        addToast('Fonds insuffisants');
        return;
      }

      patch((s) => ({ ...s, money: s.money - option.cost }));

      const newBoost = createPromotionBoost(optionId, chatAmbianceRef.current);
      setPromotionBoost((prev) => {
        if (!prev) {
          promotionBoostRef.current = newBoost;
          return newBoost;
        }
        const merged = {
          ...newBoost,
          viewersRemaining: prev.viewersRemaining + newBoost.viewersRemaining,
          followersPotential: prev.followersPotential + newBoost.followersPotential,
          unfaithful: prev.unfaithful || newBoost.unfaithful,
          lastAction: newBoost.lastAction,
        };
        promotionBoostRef.current = merged;
        return merged;
      });
      setLastCommAction(newBoost.lastAction);
      addToast(`${option.name} activée`);
      logStreamEvent('comm', option.name);
    },
    [patch, addToast, logStreamEvent]
  );

  const startStream = () => {
    sessionRef.current = {
      startFollowers: stats.followers,
      startSubs: stats.subscribers,
      startMoney: stats.money,
      peakViewers: stats.viewers,
      gameSwitchCount: 0,
      followersLostToSwitches: 0,
      adsPlayed: 0,
      adMoneyEarned: 0,
      adViewersLost: 0,
      commAtStart: promotionBoost ? { ...promotionBoost } : null,
    };
    loyaltyRef.current.recentSwitches = [];
    recentBansRef.current = [];
    currentStreamIdRef.current += 1;

    prevStatsRef.current = {
      followers: stats.followers,
      viewers: stats.viewers,
      subscribers: stats.subscribers,
    };
    prevViewersRef.current = stats.viewers;

    setLive(true);
    setDuration(0);
    setMessages([]);
    setChatAmbiance(CHAT_AMBIANCE_INITIAL);
    setProblematicViewers([]);
    setBannedUsers([]);
    setRecentEvents([]);
    setImmersiveOverlay(null);
    setAdBreak(null);
    setAdCooldown(0);
    adBreakPendingRef.current = null;
    recentChatMessagesRef.current = [];
    clearStreamAlerts();
    clearFirstViewerTimer();
    clearConversationTimers();
    recentConversationIdsRef.current = [];

    if (regularViewersRef.current.length > 0) {
      const regular = pickRegularChatter(regularViewersRef.current, []);
      if (regular) {
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(pickRegularWelcome(recentChatMessagesRef.current), regular, 'normal');
        }, 4500 + Math.random() * 8000);
      }
    }
  };

  const endStream = () => {
    const session = sessionRef.current;
    const commImpact = estimateCommImpact(promotionBoostRef.current);

    setSummary({
      channelName,
      duration: formatDuration(duration),
      peakViewers: session.peakViewers,
      followersGained: stats.followers - session.startFollowers,
      subsGained: stats.subscribers - session.startSubs,
      moneyEarned: isAffiliated ? stats.money - session.startMoney : 0,
      isAffiliated,
      gameSwitchCount: session.gameSwitchCount,
      followersLostToSwitches: session.followersLostToSwitches,
      adsPlayed: session.adsPlayed,
      adMoneyEarned: session.adMoneyEarned,
      adViewersLost: session.adViewersLost,
      commUsed: session.commAtStart !== null,
      commImpact,
      message: getSummaryMessage(
        stats.followers - session.startFollowers,
        session.peakViewers,
        stats.subscribers - session.startSubs,
        isAffiliated ? stats.money - session.startMoney : 0,
        isAffiliated,
        stats.followers,
        session.gameSwitchCount,
        session.followersLostToSwitches,
        {
          adsPlayed: session.adsPlayed,
          adMoneyEarned: session.adMoneyEarned,
          adViewersLost: session.adViewersLost,
        },
        commImpact
      ),
    });

    setLive(false);
    setDonOverlay(null);
    setImmersiveOverlay(null);
    setAdBreak(null);
    adBreakPendingRef.current = null;
    setProblematicViewers([]);
    clearStreamAlerts();
    clearFirstViewerTimer();
    clearConversationTimers();
    if (immersiveOverlayTimerRef.current) clearTimeout(immersiveOverlayTimerRef.current);
    if (videoRef.current) videoRef.current.pause();
  };

  const selectGame = (id) => {
    if (id === gameId || gameCooldown > 0) return;
    setGameId(id);
    setGameCooldown(GAME_COOLDOWN_SEC);
    if (live) {
      pushChat(gameSwitchMessage(), randomUser(bannedUsersRef.current), 'normal');
      handleGameSwitchLoyalty();
      const switchCount = loyaltyRef.current.recentSwitches.length;
      if (switchCount >= 2 && Math.random() > 0.4) {
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(pickIdentityMessage(), randomUser(bannedUsersRef.current), 'normal');
          logStreamEvent('identity', 'Commentaire sur l\'identité de la chaîne');
        }, 1200 + Math.random() * 1800);
      }
    }
  };

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !live || gameId !== 'brb') {
      if (video) {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
      return undefined;
    }

    video.src = game.video;
    video.load();
    video.play().catch(() => {});

    return () => {
      video.pause();
    };
  }, [live, gameId, game.video]);

  useEffect(() => {
    if (!live) return undefined;
    const timer = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(timer);
  }, [live]);

  useEffect(() => {
    if (!live) {
      clearFirstViewerTimer();
      return undefined;
    }

    clearFirstViewerTimer();
    firstViewerTimerRef.current = setTimeout(() => {
      if (!liveRef.current) return;
      patch((s) => {
        if (s.viewers > 0) return s;
        return { ...s, viewers: 1 };
      });
    }, 6000 + Math.random() * 24000);

    return clearFirstViewerTimer;
  }, [live, patch, clearFirstViewerTimer]);

  useEffect(() => {
    if (gameCooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setGameCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [gameCooldown > 0]);

  useEffect(() => {
    if (adCooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setAdCooldown((c) => Math.max(0, c - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [adCooldown > 0]);

  useEffect(() => {
    if (!adBreak) return undefined;
    if (adBreak.secondsLeft <= 0) {
      const pending = adBreakPendingRef.current;
      if (pending) applyAdBreakEnd(pending);
      setAdBreak(null);
      return undefined;
    }
    const timer = setTimeout(
      () => setAdBreak((b) => ({ ...b, secondsLeft: b.secondsLeft - 1 })),
      1000
    );
    return () => clearTimeout(timer);
  }, [adBreak, applyAdBreakEnd]);

  useEffect(() => {
    if (!live) return;
    sessionRef.current.peakViewers = Math.max(sessionRef.current.peakViewers, stats.viewers);
  }, [stats.viewers, live]);

  useEffect(() => {
    const nowAffiliated = stats.followers >= AFFILIATION_THRESHOLD;
    if (nowAffiliated && !wasAffiliatedRef.current) {
      addToast('Affiliation débloquée !');
      if (live) pushChat(affiliationMessage(), 'WatchCore', 'system');
    }
    wasAffiliatedRef.current = nowAffiliated;
  }, [stats.followers, live, addToast, pushChat]);

  useEffect(() => {
    if (!live) return;

    const prev = prevStatsRef.current;
    const gainedViewers = stats.viewers - prev.viewers;
    const gainedFollowers = stats.followers - prev.followers;
    const gainedSubs = stats.subscribers - prev.subscribers;

    if (gainedViewers > 0) {
      addToast(gainedViewers === 1 ? '+1 viewer' : `+${gainedViewers} viewers`);

      if (prev.viewers === 0 && stats.viewers >= 1) {
        const delay = 800 + Math.random() * 3500;
        setTimeout(() => {
          if (!liveRef.current || statsRef.current.viewers < 1) return;
          if (Math.random() > 0.35) {
            pushChat(pickCasualGreeting(), randomUser(bannedUsersRef.current), 'normal');
          }
        }, delay);
      }
    }
    if (gainedFollowers > 0) {
      addToast(gainedFollowers === 1 ? 'Nouveau follower' : `+${gainedFollowers} followers`);
      for (let i = 0; i < gainedFollowers; i += 1) {
        const alert = enqueueStreamAlert('follow');
        followedUsernamesRef.current.add(alert.username);
        const greeting = pickFollowGreeting();
        logStreamEvent('follow', `Follow de ${alert.username}`);
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(greeting, alert.username, 'follow');
        }, 300 + Math.random() * 900 + i * 400);
      }
    }
    if (gainedSubs > 0) {
      addToast(gainedSubs === 1 ? 'Nouvel abonné' : `+${gainedSubs} abonnés`);
      for (let i = 0; i < gainedSubs; i += 1) {
        const alert = enqueueStreamAlert('sub');
        const greeting = pickSubGreeting();
        logStreamEvent('sub', `Sub de ${alert.username}`);
        setTimeout(() => {
          if (!liveRef.current) return;
          pushChat(greeting, alert.username, 'sub');
        }, 400 + Math.random() * 900 + i * 500);
      }
    }

    prevStatsRef.current = {
      followers: stats.followers,
      viewers: stats.viewers,
      subscribers: stats.subscribers,
    };
  }, [stats.viewers, stats.followers, stats.subscribers, live, addToast, pushChat, enqueueStreamAlert]);

  useEffect(() => {
    if (!live) return undefined;

    let tick = 0;
    const timer = setInterval(() => {
      tick += 1;
      const boost = promotionBoostRef.current;
      const regularCount = regularViewersRef.current.length;
      let boostUpdated = false;

      patch((s) => {
        let { viewers, energy, followers, subscribers } = s;

        energy -= 0.35;

        const stability = getRegularStabilityBoost(regularCount);

        if (viewers >= 1 && tick % 4 === 0) {
          let viewerChance = 0.38;
          if (viewers < 3) viewerChance = 0.1;
          else if (viewers < 8) viewerChance = 0.2;
          else if (viewers < 15) viewerChance = 0.28;

          if (boost?.viewersRemaining > 0) {
            viewerChance *= 1.18;
            if (Math.random() < 0.28) {
              viewers += 1;
              boost.viewersRemaining -= 1;
              boostUpdated = true;
            }
          }

          if (Math.random() < viewerChance) viewers += 1;
        }

        if (regularCount >= 2 && tick % 6 === 0 && Math.random() < 0.12) {
          viewers += 1;
        }

        if (gameId === 'brb' && viewers >= 1 && tick % 5 === 0 && Math.random() > 0.55) viewers -= 1;

        if (boost?.unfaithful && viewers >= 2 && tick % 5 === 0 && Math.random() > 0.68) {
          viewers -= 1;
        }

        if (energy < 25 && viewers >= 1 && tick % 3 === 0 && Math.random() > 0.58 + stability) {
          viewers -= 1;
        }

        if (viewers >= 1 && tick % 14 === 0) {
          const durationSec = durationRef.current;
          let followChance = 0.04;
          if (durationSec < 45) followChance = 0.015;
          else if (durationSec < 120) followChance = 0.028;
          if (followers < 5) followChance *= 0.75;
          else if (followers < 20) followChance *= 0.9;
          followChance *= Math.min(1.35, 1 + viewers * 0.025);

          if (boost?.followersPotential > 0) {
            followChance *= 1.25;
            if (Math.random() < boost.followChance * 0.18) {
              followers += 1;
              boost.followersPotential -= 1;
              boostUpdated = true;
            }
          }

          if (Math.random() < followChance) followers += 1;
        }

        if (
          s.followers >= AFFILIATION_THRESHOLD &&
          viewers >= 25 &&
          tick % 22 === 0 &&
          Math.random() > 0.94
        ) {
          subscribers += 1;
        }

        return {
          ...s,
          viewers,
          energy,
          followers,
          subscribers,
          money: s.followers >= AFFILIATION_THRESHOLD ? s.money : 0,
        };
      });

      if (boostUpdated && boost) {
        setPromotionBoost({ ...boost });
      }

      if (regularCount >= 2 && tick % 5 === 0 && Math.random() < 0.22) {
        adjustChatAmbiance(0.8 + Math.random() * 0.8);
      }

      if (tick % 3 === 0 && problematicRef.current.length > 0) {
        adjustChatAmbiance(-problematicRef.current.length);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [live, gameId, patch, adjustChatAmbiance]);

  useEffect(() => {
    const prev = prevFollowersGoalRef.current;
    CHANNEL_GOALS.forEach((goal) => {
      if (prev < goal.target && stats.followers >= goal.target) {
        addToast(`Objectif atteint : ${goal.label}`);
      }
    });
    prevFollowersGoalRef.current = stats.followers;
  }, [stats.followers, addToast]);

  useEffect(() => {
    if (!live || stats.followers < AFFILIATION_THRESHOLD) return undefined;

    let timeoutId;
    let cancelled = false;

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;
        if (statsRef.current.followers >= AFFILIATION_THRESHOLD && Math.random() > 0.35) {
          triggerDonation();
        }
        schedule();
      }, getDonationDelay());
    };

    schedule();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [live, stats.followers >= AFFILIATION_THRESHOLD, triggerDonation]);

  useEffect(() => {
    if (!live) return undefined;

    let timeoutId;
    let cancelled = false;

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;
        const unbannedBots = problematicRef.current.filter((v) => v.type === 'bot').length;
        const chance = getSpawnChance(
          statsRef.current.viewers,
          chatAmbianceRef.current,
          durationRef.current,
          unbannedBots
        );
        if (Math.random() < chance) spawnProblematicViewer();
        schedule();
      }, getSpawnDelay(problematicRef.current.filter((v) => v.type === 'bot').length));
    };

    schedule();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [live, spawnProblematicViewer]);

  useEffect(() => {
    if (!live) return undefined;

    let timeoutId;
    let cancelled = false;

    const scheduleNext = () => {
      const { viewers, energy } = statsRef.current;
      const streamDurationSec = durationRef.current;
      const ambiance = chatAmbianceRef.current;
      const delay = getChatInterval(viewers, streamDurationSec);
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;

        if (
          Math.random()
          < getChatChance(viewers, ambiance, streamDurationSec)
            * getRegularChatBoost(regularViewersRef.current.length)
        ) {
          const viewersRising = viewers > prevViewersRef.current;
          const recent = recentChatMessagesRef.current;
          const chatter =
            pickRegularChatter(regularViewersRef.current, bannedUsersRef.current)
            ?? randomUser(bannedUsersRef.current);

          let text;
          if (regularViewersRef.current.includes(chatter)) {
            text = pickRegularMessage(recent);
          } else {
            const profile = viewerProfilesRef.current[chatter];
            const activity = profile?.messageCount || 0;
            if (activity >= 2 && Math.random() > 0.38) {
              text = pickReturningViewerMessage(recent);
            } else {
              text = randomChatMessage({
                viewers,
                energy,
                gameId,
                viewersRising,
                channelName,
                ambiance,
                streamDurationSec,
                recentTexts: recent,
              });
            }
          }
          pushChat(text, chatter, 'normal');
          prevViewersRef.current = viewers;
        }
        scheduleNext();
      }, delay);
    };

    scheduleNext();
    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [live, gameId, channelName, pushChat]);

  useEffect(() => {
    if (!live) {
      clearConversationTimers();
      return undefined;
    }

    let timeoutId;
    let cancelled = false;

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;

        const viewers = statsRef.current.viewers;
        const ambiance = chatAmbianceRef.current;

        if (
          viewers >= 10 &&
          !conversationActiveRef.current &&
          Math.random() > 0.12
        ) {
          const conversation = pickConversation(
            gameId,
            ambiance,
            recentConversationIdsRef.current
          );
          recentConversationIdsRef.current = [
            ...recentConversationIdsRef.current,
            conversation.id,
          ].slice(-10);
          playConversation(conversation);
        }

        schedule();
      }, getConversationDelay());
    };

    schedule();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      clearConversationTimers();
    };
  }, [live, gameId, clearConversationTimers, playConversation]);

  useEffect(() => {
    if (!live) return undefined;

    let timeoutId;
    let cancelled = false;

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;

        const regulars = regularViewersRef.current;
        if (
          regulars.length >= 2
          && !conversationActiveRef.current
          && statsRef.current.viewers >= 6
          && Math.random() > 0.18
        ) {
          const conversation = buildRegularConversation(regulars);
          playConversation(conversation);
        }

        schedule();
      }, getRegularConversationDelay());
    };

    schedule();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [live, playConversation]);

  useEffect(() => {
    if (!live) return undefined;

    let timeoutId;
    let cancelled = false;

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (cancelled || !liveRef.current) return;

        const eventType = pickStreamEventType({
          viewers: statsRef.current.viewers,
          durationSec: durationRef.current,
          gameSwitchCount: sessionRef.current.gameSwitchCount,
        });

        if (eventType) triggerStreamEvent(eventType);

        schedule();
      }, getStreamEventCheckDelay());
    };

    schedule();

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [live, triggerStreamEvent]);

  useEffect(() => () => {
    if (donOverlayTimerRef.current) clearTimeout(donOverlayTimerRef.current);
    if (immersiveOverlayTimerRef.current) clearTimeout(immersiveOverlayTimerRef.current);
  }, []);

  useEffect(() => {
    if (activeStreamAlert || streamAlertQueue.length === 0) return;
    const [next, ...rest] = streamAlertQueue;
    setStreamAlertQueue(rest);
    setActiveStreamAlert(next);
  }, [activeStreamAlert, streamAlertQueue]);

  useEffect(() => {
    if (!activeStreamAlert) return undefined;
    const duration = ALERT_DURATION_MS[activeStreamAlert.type] ?? 4000;
    const timer = setTimeout(() => setActiveStreamAlert(null), duration);
    return () => clearTimeout(timer);
  }, [activeStreamAlert]);

  const isGameLocked = (id) => id !== gameId && gameCooldown > 0;

  if (!hydrated) return null;

  return (
    <>
      {showChannelModal && (
        <ChannelModal
          input={channelInput}
          onInput={(v) => {
            setChannelInput(v);
            setChannelError('');
          }}
          onSubmit={handleChannelSubmit}
          error={channelError}
          isEdit={isEditChannel}
        />
      )}

      {showResetConfirm && (
        <ResetConfirmModal
          onCancel={() => setShowResetConfirm(false)}
          onConfirm={handleResetConfirm}
        />
      )}

      {isResetting && (
        <div className="reset-transition">
          <p className="reset-transition__text">Préparation d&apos;une nouvelle chaîne...</p>
        </div>
      )}

      <div className={`watchcore ${isResetting ? 'watchcore--fading' : ''}`}>
      {ready && (
        <>
          <header className="topbar">
            <div className="topbar__brand">
              <div className="topbar__brand-text">
                <span className="topbar__logo">WatchCore</span>
                <span className="topbar__channel">· Chaîne : {channelName}</span>
              </div>
              {live && <span className="topbar__live-dot" />}
            </div>
            <div className="topbar__stats">
              <div className="topbar__stat">
                <span className="topbar__stat-label">Followers</span>
                <span className="topbar__stat-value">{stats.followers}</span>
              </div>
              <div className="topbar__stat">
                <span className="topbar__stat-label">Viewers</span>
                <span className="topbar__stat-value topbar__stat-value--live">{stats.viewers}</span>
              </div>
              <div className="topbar__stat">
                <span className="topbar__stat-label">Subs</span>
                <span className="topbar__stat-value">{stats.subscribers}</span>
              </div>
              <div className="topbar__stat">
                <span className="topbar__stat-label">Argent</span>
                <span className="topbar__stat-value">
                  {isAffiliated ? `${stats.money.toFixed(2)} €` : '0.00 €'}
                </span>
              </div>
              <div className="topbar__stat topbar__stat--ambiance">
                <span className="topbar__stat-label">Ambiance du chat</span>
                <span className={`topbar__ambiance topbar__ambiance--${getAmbianceClass(chatAmbiance)}`}>
                  {getAmbianceLabel(chatAmbiance)}
                  <span className="topbar__ambiance-num">{Math.round(chatAmbiance)}</span>
                </span>
              </div>
              <div className="topbar__stat topbar__stat--energy">
                <span className="topbar__stat-label">Énergie</span>
                <div className="energy-bar">
                  <div
                    className="energy-bar__fill"
                    style={{ width: `${stats.energy}%` }}
                    data-low={stats.energy < 25}
                  />
                  <span className="energy-bar__text">{Math.round(stats.energy)}%</span>
                </div>
              </div>
            </div>
          </header>

          <div className={`affiliation ${isAffiliated ? 'affiliation--active' : ''}`}>
            {isAffiliated ? (
              <span>Affilié · dons activés</span>
            ) : (
              <span>Non affilié</span>
            )}
            <button type="button" className="affiliation__edit" onClick={openEditChannel}>
              Changer le nom de la chaîne
            </button>
          </div>

          <main className="stage">
            <section className="stream-col">
              <div className="channel-panel">
                <span className="channel-panel__label">Chaîne</span>
                <span className="channel-panel__name">{channelName}</span>
              </div>

              <div className="stream-layout">
                <GameSelector
                  games={GAMES}
                  selectedGameId={gameId}
                  onSwitchGame={selectGame}
                  gameCooldown={gameCooldown}
                  isGameLocked={isGameLocked}
                />

                <div className={`stream ${live ? 'stream--live' : 'stream--offline'}`}>
                  <div className={`stream__screen ${adBreak ? 'stream__screen--ad' : ''}`}>
                    {live ? (
                      <>
                        <LiveStreamScene game={game} videoRef={videoRef} dimmed={Boolean(adBreak)} />

                        <div className="stream__overlay">
                          <div className="stream__overlay-gradient" />
                          <div className="stream__overlay-top">
                            <span className="stream__live-badge">
                              <span className="stream__live-dot" />
                              LIVE sur {channelName}
                            </span>
                            <span className="stream__game-name">{game.emoji} {game.name}</span>
                            <span className="stream__duration">{formatDuration(duration)}</span>
                          </div>
                          <div className="stream__viewers-pill">👁 {stats.viewers}</div>

                          {donOverlay && (
                            <div key={donOverlay.id} className="stream__don-alert">
                              <span className="stream__don-icon">💜</span>
                              {donOverlay.text}
                            </div>
                          )}

                          <StreamAlertOverlay alert={activeStreamAlert} />
                          <StreamEventOverlay event={immersiveOverlay} />
                          {adBreak && (
                            <AdBreakOverlay secondsLeft={adBreak.secondsLeft} />
                          )}
                        </div>
                      </>
                    ) : (
                      <div className="stream__offline">
                        <span className="stream__offline-label">STREAM OFFLINE</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <CreatorDashboard
                isLive={live}
                streamDuration={duration}
                formatDuration={formatDuration}
                onStartStream={startStream}
                onEndStream={endStream}
                problematicViewers={problematicViewers}
                onBanViewer={banViewer}
                chatAmbiance={chatAmbiance}
                energyLow={stats.energy < 25}
                followers={stats.followers}
                isAffiliated={isAffiliated}
                affiliationThreshold={AFFILIATION_THRESHOLD}
                recentEvents={recentEvents}
                onNewChannel={() => setShowResetConfirm(true)}
                money={stats.money}
                onLaunchAd={launchAd}
                adActive={Boolean(adBreak)}
                adCooldown={adCooldown}
                promotionBoost={promotionBoost}
                lastCommAction={lastCommAction}
                onInvestCommunication={investCommunication}
                regularViewers={regularViewers}
                recentRegulars={recentRegulars}
                communityLabel={getCommunityLabel(regularViewers.length)}
                loyaltyScore={getLoyaltyScore(regularViewers.length)}
              />
            </section>

            <aside className="chat">
              <header className="chat__head">
                <h2>Chat · {channelName}</h2>
                <span className="chat__viewers">{stats.viewers} viewers</span>
              </header>
              <ul className="chat__list" ref={chatRef}>
                {messages.map((m) => (
                  <li
                    key={m.id}
                    className={`chat__msg ${m.type === 'deleted' ? 'deleted-message' : ''} ${m.type === 'don' ? 'chat__msg--don' : ''} ${m.type === 'system' ? 'chat__msg--system' : ''} ${m.type === 'follow' ? 'chat__msg--follow' : ''} ${m.type === 'sub' ? 'chat__msg--sub' : ''} ${m.type === 'toxic' ? 'chat__msg--toxic' : ''} ${m.type === 'bot' ? 'chat__msg--bot' : ''}`}
                  >
                    <span className="chat__user">
                      {regularViewers.includes(m.user) && (
                        <span className="chat__regular-badge" title="Habitue">⭐</span>
                      )}
                      {m.user}
                    </span>
                    <span className="chat__text">{m.text}</span>
                  </li>
                ))}
              </ul>
              <footer className="chat__foot">
                <input type="text" placeholder="Envoyer un message..." disabled />
              </footer>
            </aside>
          </main>

          <div className="toasts">
            {toasts.map((t) => (
              <div key={t.id} className="toast">{t.text}</div>
            ))}
          </div>

          {summary && (
            <div className="summary-overlay">
              <div className="summary-modal">
                <h2>Résumé du stream de {summary.channelName}</h2>
                <p className="summary-modal__sub">Session terminée</p>

                <ul className="summary-modal__stats">
                  <li><span>Durée</span><strong>{summary.duration}</strong></li>
                  <li><span>Viewers max</span><strong>{summary.peakViewers}</strong></li>
                  <li>
                    <span>Followers gagnés</span>
                    <strong className={summary.followersGained >= 0 ? 'positive' : 'negative'}>
                      {summary.followersGained >= 0 ? '+' : ''}{summary.followersGained}
                    </strong>
                  </li>
                  <li>
                    <span>Subs gagnés</span>
                    <strong className={summary.subsGained > 0 ? 'positive' : ''}>
                      {summary.subsGained > 0 ? `+${summary.subsGained}` : '0'}
                    </strong>
                  </li>
                  <li>
                    <span>Argent gagné</span>
                    <strong className={summary.moneyEarned > 0 ? 'positive' : ''}>
                      {summary.isAffiliated
                        ? `+${summary.moneyEarned.toFixed(2)} €`
                        : '0.00 € (non affilié)'}
                    </strong>
                  </li>
                  <li><span>Changements de jeu</span><strong>{summary.gameSwitchCount}</strong></li>
                  <li>
                    <span>Followers perdus (switchs)</span>
                    <strong className={summary.followersLostToSwitches > 0 ? 'negative' : ''}>
                      {summary.followersLostToSwitches > 0
                        ? `-${summary.followersLostToSwitches}`
                        : '0'}
                    </strong>
                  </li>
                  <li>
                    <span>Pubs lancées</span>
                    <strong>{summary.adsPlayed ?? 0}</strong>
                  </li>
                  <li>
                    <span>Argent via pubs</span>
                    <strong className={(summary.adMoneyEarned ?? 0) > 0 ? 'positive' : ''}>
                      {(summary.adMoneyEarned ?? 0) > 0
                        ? `+${summary.adMoneyEarned.toFixed(2)} €`
                        : '0.00 €'}
                    </strong>
                  </li>
                  <li>
                    <span>Viewers perdus (pubs)</span>
                    <strong className={(summary.adViewersLost ?? 0) > 0 ? 'negative' : ''}>
                      {(summary.adViewersLost ?? 0) > 0
                        ? `-${summary.adViewersLost}`
                        : '0'}
                    </strong>
                  </li>
                  <li>
                    <span>Communication</span>
                    <strong>{summary.commUsed ? 'Active au départ' : 'Non utilisée'}</strong>
                  </li>
                  {summary.commImpact && summary.commUsed && (
                    <li>
                      <span>Impact communication</span>
                      <strong>{summary.commImpact}</strong>
                    </li>
                  )}
                </ul>

                <p className="summary-modal__msg">{summary.message}</p>

                <button
                  type="button"
                  className="dash-btn dash-btn--primary summary-modal__btn"
                  onClick={() => setSummary(null)}
                >
                  Continuer
                </button>
              </div>
            </div>
          )}
        </>
      )}
      </div>
    </>
  );
}
