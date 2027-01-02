import { useEffect, useState } from 'react';
import { useTheme } from '../../providers/ThemeContext';
import { DIFFICULTY_CONFIG, DIGIT_CHALLENGE_TOPICS, DigitChallengeEngine } from './genzprep-digit-challenge';

function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function DigitChallenge({ onBack }) {
  const { C } = useTheme();
  const [engine, setEngine] = useState(null);
  const [gameState, setGameState] = useState(null);

  useEffect(() => {
    const gameEngine = new DigitChallengeEngine({
      difficulty: 'all',
      topic: 'all',
      durationMs: 360000,
      onStateChange: setGameState,
    });
    setEngine(gameEngine);
    return () => gameEngine.stopTimer();
  }, []);

  if (!engine || !gameState) return null;

  const puzzle = gameState.currentPuzzle;
  const cardStyle = {
    background: C.bgCard,
    border: `1px solid ${C.border}`,
    borderRadius: 16,
    padding: 20,
  };
  const buttonStyle = {
    border: `1px solid ${C.border}`,
    borderRadius: 9,
    padding: '9px 14px',
    color: C.navy,
    background: C.bgCard,
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
  };

  const updateFilter = (key, value) => {
    engine[key] = value;
    engine.reset();
  };

  return (
    <main style={{ maxWidth: 960, margin: '34px auto', padding: '0 18px 48px', color: C.text }}>
      <button type="button" onClick={onBack} style={{ ...buttonStyle, marginBottom: 18 }}>
        ← Back to home
      </button>

      <section style={{ ...cardStyle, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ color: C.brand, fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              GenZprep Cognitive Lab
            </div>
            <h1 style={{ margin: '6px 0', color: C.navy, fontSize: 'clamp(23px, 4vw, 32px)' }}>Digit Challenge</h1>
            <p style={{ margin: 0, color: C.textMid, fontSize: 14 }}>
              Fill each blank with a unique tray digit to balance the equation.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ ...cardStyle, padding: '10px 14px', fontWeight: 800 }}>⏱ {formatTime(gameState.remainingMs)}</div>
            <div style={{ ...cardStyle, padding: '10px 14px', fontWeight: 800, color: C.brand }}>★ {gameState.score} pts</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', margin: '22px 0' }}>
          <label style={{ color: C.textMid, fontSize: 13, fontWeight: 700 }}>
            Difficulty{' '}
            <select
              aria-label="Difficulty"
              value={gameState.difficulty}
              disabled={gameState.phase === 'RUNNING'}
              onChange={(event) => updateFilter('difficulty', event.target.value)}
              style={{ marginLeft: 5, padding: '8px 10px', borderRadius: 8, border: `1px solid ${C.border}`, background: C.bgCard, color: C.text }}
            >
              <option value="all">All levels</option>
              {Object.values(DIFFICULTY_CONFIG).map((difficulty) => (
                <option key={difficulty.id} value={difficulty.id}>{difficulty.label}</option>
              ))}
            </select>
          </label>
          <label style={{ color: C.textMid, fontSize: 13, fontWeight: 700 }}>
            Topic{' '}
            <select
              aria-label="Topic"
              value={gameState.topic}
              disabled={gameState.phase === 'RUNNING'}
              onChange={(event) => updateFilter('topic', event.target.value)}
              style={{ marginLeft: 5, padding: '8px 10px', borderRadius: 8, border: `1px solid ${C.border}`, background: C.bgCard, color: C.text, maxWidth: 260 }}
            >
              <option value="all">All topics</option>
              {Object.values(DIGIT_CHALLENGE_TOPICS).map((topic) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
          </label>
          {gameState.phase === 'IDLE' ? (
            <button type="button" onClick={() => engine.start()} style={{ ...buttonStyle, background: C.brand, border: `1px solid ${C.brand}`, color: '#fff' }}>
              Start 6-minute sprint
            </button>
          ) : (
            <button type="button" onClick={() => engine.reset()} style={buttonStyle}>Reset sprint</button>
          )}
        </div>

        {gameState.phase === 'SUMMARY' ? (
          <div style={{ ...cardStyle, background: C.bgMuted }}>
            <h2 style={{ marginTop: 0, color: C.navy }}>Sprint scorecard</h2>
            <p style={{ color: C.textMid, lineHeight: 1.8 }}>
              Score: <strong>{gameState.summary.score}</strong> · Solved: <strong>{gameState.summary.solved}</strong> ·
              Accuracy: <strong>{gameState.summary.accuracyPercent}%</strong> · Best streak: <strong>{gameState.summary.bestStreak}</strong> ·
              Average solve time: <strong>{gameState.summary.avgSolveSec}s</strong>
            </p>
            <button type="button" onClick={() => engine.start()} style={{ ...buttonStyle, background: C.success, border: `1px solid ${C.success}`, color: '#fff' }}>
              Play again
            </button>
          </div>
        ) : puzzle ? (
          <div style={{ ...cardStyle, background: C.bgMuted }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', color: C.textMid, fontSize: 13 }}>
              <span>
                {gameState.phase === 'RUNNING' ? `Question ${gameState.currentIndex + 1}` : 'Ready'} ·{' '}
                {DIFFICULTY_CONFIG[puzzle.difficulty].label} · {puzzle.topic}
              </span>
              <span>🔥 Streak: {gameState.streak}</span>
            </div>

            <div aria-label="Equation" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, flexWrap: 'wrap', margin: '28px 0', fontSize: 25, fontWeight: 800 }}>
              {puzzle.tokens.map((token, tokenIndex) => {
                if (token === null) {
                  const slotIndex = puzzle.tokens.slice(0, tokenIndex).filter((part) => part === null).length;
                  const value = gameState.slots[slotIndex];
                  return (
                    <button
                      key={`slot-${tokenIndex}`}
                      type="button"
                      aria-label={`Blank ${slotIndex + 1}${value === null ? '' : `, ${value}`}`}
                      onClick={() => engine.clearSlot(slotIndex)}
                      disabled={gameState.phase !== 'RUNNING' || value === null}
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 10,
                        border: `2px dashed ${value === null ? C.borderDark : C.brand}`,
                        background: C.bgCard,
                        color: C.brand,
                        fontSize: 21,
                        fontWeight: 800,
                        cursor: value === null ? 'default' : 'pointer',
                      }}
                    >
                      {value === null ? '?' : value}
                    </button>
                  );
                }
                return <span key={`token-${tokenIndex}`} style={{ color: C.navy, padding: '4px 5px' }}>{token === '*' ? '×' : token === '/' ? '÷' : token}</span>;
              })}
            </div>

            <div aria-label="Available digits" style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
              {puzzle.tray.map((digit, index) => {
                const available = gameState.slots.filter((value) => value === digit).length < puzzle.tray.filter((value) => value === digit).length;
                return (
                  <button
                    key={`${digit}-${index}`}
                    type="button"
                    onClick={() => engine.placeDigit(digit)}
                    disabled={gameState.phase !== 'RUNNING' || !available}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: 10,
                      border: `1px solid ${C.border}`,
                      background: gameState.phase === 'RUNNING' && available ? C.brand : C.bgCard,
                      color: gameState.phase === 'RUNNING' && available ? '#fff' : C.textMut,
                      fontSize: 19,
                      fontWeight: 800,
                      cursor: gameState.phase === 'RUNNING' && available ? 'pointer' : 'not-allowed',
                    }}
                  >
                    {digit}
                  </button>
                );
              })}
            </div>

            {gameState.lastFeedback ? (
              <p role="status" style={{ textAlign: 'center', color: gameState.lastFeedback.type === 'success' ? C.success : C.textMid, fontWeight: 700 }}>
                {gameState.lastFeedback.text}
              </p>
            ) : (
              <p style={{ textAlign: 'center', color: C.textMid, fontSize: 13 }}>Hint: {puzzle.hint}</p>
            )}

            {gameState.phase === 'RUNNING' && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                <button type="button" onClick={() => engine.clearAllSlots()} style={buttonStyle}>Clear blanks</button>
                <button type="button" onClick={() => engine.skip()} style={buttonStyle}>Skip</button>
                <button type="button" onClick={() => engine.submit()} style={{ ...buttonStyle, background: C.success, border: `1px solid ${C.success}`, color: '#fff' }}>
                  Submit answer
                </button>
              </div>
            )}
          </div>
        ) : null}
      </section>
    </main>
  );
}
