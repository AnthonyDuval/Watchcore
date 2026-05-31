export default function GameSelector({
  games,
  selectedGameId,
  onSwitchGame,
  gameCooldown,
  isGameLocked,
}) {
  const handleChange = (e) => {
    const id = e.target.value;
    if (id !== selectedGameId && !isGameLocked(id)) {
      onSwitchGame(id);
    }
  };

  return (
    <aside className="stream-games">
      <label htmlFor="game-select" className="stream-games__label">
        Catégories
      </label>
      <select
        id="game-select"
        className="stream-games__select"
        value={selectedGameId}
        onChange={handleChange}
      >
        {games.map((g) => (
          <option key={g.id} value={g.id} disabled={isGameLocked(g.id)}>
            {g.emoji} {g.name}
          </option>
        ))}
      </select>
      {gameCooldown > 0 && (
        <p className="stream-games__cooldown">Changement dans {gameCooldown}s</p>
      )}
    </aside>
  );
}
