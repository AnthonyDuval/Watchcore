const PARTICLE_COUNT = 10;

export default function LiveStreamScene({ game, videoRef, dimmed = false }) {
  const isBrb = game.id === 'brb';

  if (isBrb) {
    return (
      <div className={`live-scene live-scene--brb ${dimmed ? 'live-scene--dimmed' : ''}`}>
        <video
          ref={videoRef}
          className="live-scene__brb-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div className="live-scene__brb-badge">MODE BRB</div>
      </div>
    );
  }

  return (
    <div className={`live-scene live-scene--${game.id} ${dimmed ? 'live-scene--dimmed' : ''}`}>
      <div className="live-scene__bg" aria-hidden>
        <div className="live-scene__gradient" />
        <div className="live-scene__glow" />
        <div className="live-scene__line live-scene__line--a" />
        <div className="live-scene__line live-scene__line--b" />
        <div className="live-scene__line live-scene__line--c" />
        {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
          <span key={i} className="live-scene__particle" style={{ '--i': i }} />
        ))}
        <div className="live-scene__scanlines" />
        <div className="live-scene__noise" />
      </div>

      <div className="live-scene__content">
        <h2 className="live-scene__title">STREAM EN COURS</h2>
        <span className="live-scene__category">{game.category}</span>
      </div>
    </div>
  );
}
