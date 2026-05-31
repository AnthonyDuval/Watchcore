export default function AdBreakOverlay({ secondsLeft }) {
  return (
    <div className="ad-break-overlay">
      <div className="ad-break-overlay__panel">
        <span className="ad-break-overlay__label">PAUSE PUBLICITAIRE</span>
        <span className="ad-break-overlay__countdown">
          Retour au stream dans {secondsLeft}s
        </span>
      </div>
    </div>
  );
}
