import {
  getAmbianceClass,
  getAmbianceLabel,
  TYPE_LABELS,
} from '../data/moderation';
import { CHANNEL_GOALS, getGoalProgress, getGoalStatus } from '../data/goals';
import { EVENT_TYPE_LABELS } from '../data/streamEvents';
import { COMM_OPTIONS } from '../data/communication';

const EVENT_ICONS = {
  raid: '⚔️',
  clip: '🎬',
  follow: '⭐',
  sub: '👑',
  don: '💜',
  ban: '🚫',
  follow_loss: '📉',
  hype: '🔥',
  regular: '★',
  identity: '💬',
  bot_spam: '🤖',
  stay_game: '🎮',
  ad: '📺',
  comm: '📣',
};

export default function CreatorDashboard({
  isLive,
  streamDuration,
  formatDuration,
  onStartStream,
  onEndStream,
  problematicViewers,
  onBanViewer,
  chatAmbiance,
  energyLow,
  followers,
  isAffiliated,
  affiliationThreshold,
  recentEvents,
  onNewChannel,
  money,
  onLaunchAd,
  adActive,
  adCooldown,
  promotionBoost,
  lastCommAction,
  onInvestCommunication,
  regularViewers,
  recentRegulars,
  communityLabel,
  loyaltyScore,
}) {
  const ambianceLabel = getAmbianceLabel(chatAmbiance);
  const ambianceClass = getAmbianceClass(chatAmbiance);
  const affiliationProgress = Math.min(100, Math.round((followers / affiliationThreshold) * 100));

  const canLaunchAd = isLive && isAffiliated && !adActive && adCooldown <= 0;

  return (
    <div className="dashboard">
      <h2 className="dashboard__title">Dashboard Créateur</h2>

      {!isAffiliated && (
        <section className="dash-affiliation-banner">
          <p className="dash-affiliation-banner__text">
            Objectif affiliation : {followers} / {affiliationThreshold} followers
          </p>
          <div className="dash-affiliation-banner__bar">
            <div
              className="dash-affiliation-banner__fill"
              style={{ width: `${affiliationProgress}%` }}
            />
          </div>
        </section>
      )}

      <div className="dashboard__grid">
        <section className="dash-card">
          <h3 className="dash-card__title">Contrôle du stream</h3>
          <div className="dash-card__status">
            <span className={`dash-status ${isLive ? 'dash-status--live' : ''}`}>
              {isLive ? 'LIVE' : 'OFFLINE'}
            </span>
            {isLive && (
              <span className="dash-duration">{formatDuration(streamDuration)}</span>
            )}
          </div>
          <div className="dash-card__actions">
            <button
              type="button"
              className="dash-btn dash-btn--primary"
              disabled={isLive}
              onClick={onStartStream}
            >
              ▶ Lancer le stream
            </button>
            <button
              type="button"
              className="dash-btn dash-btn--danger"
              disabled={!isLive}
              onClick={onEndStream}
            >
              ⏹ Terminer le stream
            </button>
          </div>
          {isAffiliated && (
            <div className="dash-ads">
              <button
                type="button"
                className="dash-btn dash-btn--ad"
                disabled={!canLaunchAd}
                onClick={onLaunchAd}
              >
                📺 Lancer une pub
              </button>
              {!isLive && (
                <p className="dash-ads__hint">Disponible pendant le live.</p>
              )}
              {isLive && adActive && (
                <p className="dash-ads__hint">Pub en cours...</p>
              )}
              {isLive && !adActive && adCooldown > 0 && (
                <p className="dash-ads__hint">Cooldown pub : {adCooldown}s</p>
              )}
              {isLive && canLaunchAd && (
                <p className="dash-ads__hint">Gagne de l&apos;argent, mais risque de faire partir des viewers.</p>
              )}
            </div>
          )}
        </section>

        <section className="dash-card">
          <h3 className="dash-card__title">Communication</h3>
          <div className="dash-comm">
            <p className="dash-comm__money">
              Argent disponible : <strong>{isAffiliated ? `${money.toFixed(2)} €` : '0.00 €'}</strong>
            </p>
            <p className="dash-comm__status">
              {promotionBoost
                ? promotionBoost.statusLabel
                : 'Aucune communication active.'}
            </p>
            {promotionBoost && (
              <p className="dash-comm__boost">
                Boost prévu : ~{promotionBoost.viewersRemaining} viewers · ~
                {promotionBoost.followersPotential} followers possibles
                {promotionBoost.unfaithful ? ' · audience peu fidèle' : ''}
              </p>
            )}
            {lastCommAction && (
              <p className="dash-comm__last">Dernière action : {lastCommAction}</p>
            )}
            <div className="dash-comm__actions">
              {COMM_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="dash-btn dash-btn--comm"
                  disabled={!isAffiliated || money < option.cost}
                  onClick={() => onInvestCommunication(option.id)}
                  title={option.statusLabel}
                >
                  {option.name} ({option.cost} €)
                </button>
              ))}
            </div>
            {!isAffiliated && (
              <p className="dash-comm__hint">Affiliation requise pour investir.</p>
            )}
          </div>
        </section>

        <section className="dash-card">
          <h3 className="dash-card__title">Communauté</h3>
          <div className="dash-community">
            <p className="dash-community__label">{communityLabel}</p>
            <p className="dash-community__count">
              {regularViewers.length} habitué{regularViewers.length !== 1 ? 's' : ''}
            </p>
            <div className="dash-community__loyalty">
              <span>Fidélité globale</span>
              <div className="dash-community__loyalty-bar">
                <div
                  className="dash-community__loyalty-fill"
                  style={{ width: `${loyaltyScore}%` }}
                />
              </div>
              <span className="dash-community__loyalty-val">{loyaltyScore}/100</span>
            </div>
            {recentRegulars.length > 0 ? (
              <ul className="dash-community__recent">
                {recentRegulars.slice(0, 4).map((entry) => (
                  <li key={`${entry.username}-${entry.time}`}>
                    <span className="dash-community__star">⭐</span>
                    {entry.username}
                    <span className="dash-community__time">{entry.time}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dash-comm__hint">
                Les viewers fidèles apparaîtront ici après plusieurs streams.
              </p>
            )}
          </div>
        </section>

        <section className="dash-card">
          <h3 className="dash-card__title">Ambiance du chat</h3>
          <div className={`dash-ambiance dash-ambiance--${ambianceClass}`}>
            <p className="dash-ambiance__label">{ambianceLabel}</p>
            <div className="dash-ambiance__bar">
              <div className="dash-ambiance__fill" style={{ width: `${chatAmbiance}%` }} />
            </div>
            <span className="dash-ambiance__hint">{Math.round(chatAmbiance)}/100</span>
          </div>
        </section>

        <section className="dash-card">
          <h3 className="dash-card__title">Objectifs de chaîne</h3>
          <ul className="dash-goals">
            {CHANNEL_GOALS.map((goal) => {
              const status = getGoalStatus(followers, goal.target);
              return (
                <li key={goal.id} className={`dash-goal ${status === 'done' ? 'dash-goal--done' : ''}`}>
                  <div className="dash-goal__head">
                    <span className="dash-goal__label">{goal.label}</span>
                    <span className="dash-goal__status">
                      {status === 'done' ? '✓ Terminé' : `${followers}/${goal.target}`}
                    </span>
                  </div>
                  {status !== 'done' && (
                    <div className="dash-goal__bar">
                      <div
                        className="dash-goal__fill"
                        style={{ width: `${getGoalProgress(followers, goal.target)}%` }}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="dash-card dash-card--wide">
          <h3 className="dash-card__title">Événements récents</h3>
          {!isLive || recentEvents.length === 0 ? (
            <p className="dash-mod__empty">
              {isLive ? 'Aucun événement pour le moment.' : 'Lance un stream pour voir les événements.'}
            </p>
          ) : (
            <ul className="dash-events">
              {recentEvents.map((ev) => (
                <li key={ev.id} className={`dash-event dash-event--${ev.type}`}>
                  <span className="dash-event__icon">{EVENT_ICONS[ev.type] || '•'}</span>
                  <div className="dash-event__body">
                    <span className="dash-event__type">{EVENT_TYPE_LABELS[ev.type] || ev.type}</span>
                    <span className="dash-event__label">{ev.label}</span>
                  </div>
                  <span className="dash-event__time">{ev.time}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="dash-card dash-card--wide">
          <h3 className="dash-card__title">Modération</h3>
          {!isLive ? (
            <p className="dash-mod__empty">Lance un stream pour surveiller le chat.</p>
          ) : problematicViewers.length === 0 ? (
            <p className="dash-mod__empty">Aucun viewer problématique détecté.</p>
          ) : (
            <ul className="dash-mod__list">
              {problematicViewers.map((v) => (
                <li key={v.id} className="dash-mod__item">
                  <div className="dash-mod__info">
                    <span className="dash-mod__user">{v.username}</span>
                    <span className={`dash-mod__badge dash-mod__badge--${v.type}`}>
                      {TYPE_LABELS[v.type] || v.type}
                    </span>
                    <p className="dash-mod__msg">&quot;{v.message}&quot;</p>
                  </div>
                  <button
                    type="button"
                    className="dash-btn dash-btn--ban"
                    onClick={() => onBanViewer(v.id)}
                  >
                    Bannir
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {energyLow && isLive && (
        <p className="dashboard__warn">Énergie basse — les viewers peuvent partir.</p>
      )}

      <div className="dashboard__footer">
        <button
          type="button"
          className="dash-btn dash-btn--new-channel"
          onClick={onNewChannel}
        >
          Démarrer une nouvelle chaîne
        </button>
      </div>
    </div>
  );
}
