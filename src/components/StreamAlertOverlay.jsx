const CONFETTI = ['✦', '✧', '★', '•', '✦', '✧', '★', '•'];

export default function StreamAlertOverlay({ alert }) {
  if (!alert) return null;

  const isSub = alert.type === 'sub';

  return (
    <div
      key={alert.id}
      className={`stream-alert ${isSub ? 'alert-subscriber' : 'alert-follower'}`}
      role="status"
      aria-live="polite"
    >
      {isSub && (
        <div className="alert-subscriber__confetti" aria-hidden="true">
          {CONFETTI.map((particle, i) => (
            <span
              key={i}
              className="alert-subscriber__particle"
              style={{ '--i': i }}
            >
              {particle}
            </span>
          ))}
        </div>
      )}

      <span className="stream-alert__icon">{isSub ? '👑' : '⭐'}</span>
      <span className="stream-alert__text">{alert.message}</span>
    </div>
  );
}
