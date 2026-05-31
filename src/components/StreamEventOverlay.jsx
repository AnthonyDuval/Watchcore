export default function StreamEventOverlay({ event }) {
  if (!event) return null;

  const isRaid = event.variant === 'raid';
  const isHype = event.variant === 'hype';

  return (
    <div
      key={event.id}
      className={`stream-event-overlay ${isRaid ? 'stream-event-overlay--raid' : ''} ${isHype ? 'stream-event-overlay--hype' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="stream-event-overlay__icon">{isRaid ? '⚔️' : '🔥'}</span>
      <span className="stream-event-overlay__text">{event.text}</span>
    </div>
  );
}
