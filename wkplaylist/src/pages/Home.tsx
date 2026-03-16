import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ButtonA } from '../assets/Button';
import { ExerciseTimer } from '../assets/ExerciseTimer';
import type { Exercise } from '../Types';

const REST_DURATION = 10; // segundos de descanso entre exercícios

interface HomeProps {
  exercises: Exercise[];
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Exercise>) => void;
}

type SequenceState =
  | { phase: 'idle' }
  | { phase: 'running'; activeIndex: number }
  | { phase: 'resting'; nextIndex: number; restTimeLeft: number }
  | { phase: 'done' };

export function Home({ exercises, onRemove, onUpdate }: HomeProps) {
  const navigate = useNavigate();
  const [seq, setSeq] = useState<SequenceState>({ phase: 'idle' });
  const restIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Beep sonoro via AudioContext
  const playBeep = (frequency = 880, duration = 0.15, times = 3) => {
    try {
      const ctx = new AudioContext();
      for (let i = 0; i < times; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + duration);
        osc.start(ctx.currentTime + i * 0.25);
        osc.stop(ctx.currentTime + i * 0.25 + duration);
      }
    } catch (_) { /* sem suporte */ }
  };

  // Gerencia o intervalo de descanso
  useEffect(() => {
    if (seq.phase === 'resting') {
      restIntervalRef.current = setInterval(() => {
        setSeq(prev => {
          if (prev.phase !== 'resting') return prev;
          if (prev.restTimeLeft <= 1) {
            clearInterval(restIntervalRef.current!);
            playBeep(1046, 0.15, 1); // beep final do descanso
            return { phase: 'running', activeIndex: prev.nextIndex };
          }
          // Beep nos últimos 3s
          if (prev.restTimeLeft <= 4) playBeep(660, 0.1, 1);
          return { ...prev, restTimeLeft: prev.restTimeLeft - 1 };
        });
      }, 1000);
    }
    return () => { if (restIntervalRef.current) clearInterval(restIntervalRef.current); };
  }, [seq.phase === 'resting' ? 'resting' : seq.phase]);

  // Reset sequência se lista mudar
  useEffect(() => {
    setSeq({ phase: 'idle' });
  }, [exercises.length]);

  const handleFinished = (index: number) => {
    playBeep(880, 0.15, 3);
    const nextIndex = index + 1;
    if (nextIndex >= exercises.length) {
      setSeq({ phase: 'done' });
    } else {
      setSeq({ phase: 'resting', nextIndex, restTimeLeft: REST_DURATION });
    }
  };

  const handleStart = (index: number) => {
    // Usuário clicou ▶ manualmente — assume este como ativo
    if (restIntervalRef.current) clearInterval(restIntervalRef.current);
    setSeq({ phase: 'running', activeIndex: index });
  };

  const handleRestartWorkout = () => {
    setSeq({ phase: 'idle' });
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>WKList</h1>

      <div className="button-container">
        <ButtonA
          title="Adicionar Treino"
          text="Adicionar Novo Exercício"
          onClick={() => navigate('/add-exercise')}
        />
      </div>

      {/* Banner de treino concluído */}
      {seq.phase === 'done' && (
        <div className="workout-done-banner">
          <span className="done-emoji">🏆</span>
          <div>
            <strong>Treino concluído!</strong>
            <p>Todos os exercícios foram realizados.</p>
          </div>
          <button className="timer-save-btn" onClick={handleRestartWorkout}>
            Novo treino
          </button>
        </div>
      )}

      <div className="exercise-list" style={{ marginTop: '30px', width: '100%', maxWidth: '600px' }}>
        <h2 style={{ marginBottom: '15px' }}>Seus Exercícios:</h2>

        {exercises.length === 0 ? (
          <p>Nenhum exercício salvo.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {exercises.map((item, index) => {
              const isActive =
                seq.phase === 'running' && seq.activeIndex === index;
              const isResting =
                seq.phase === 'resting' && seq.nextIndex === index;
              const restTimeLeft =
                isResting && seq.phase === 'resting' ? seq.restTimeLeft : 0;

              return (
                <li
                  key={item.id}
                  style={{
                    padding: '16px',
                    border: '1px solid #444',
                    marginBottom: '12px',
                    borderRadius: '12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#2a2a2a',
                    color: '#fff',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
                    gap: '16px',
                    flexWrap: 'wrap',
                    transition: 'border-color 0.3s',
                    ...(isActive ? { borderColor: '#4ade80' } : {}),
                    ...(isResting ? { borderColor: '#facc15' } : {}),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
                    <span className="exercise-index">{index + 1}</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{item.name}</span>
                    <button
                      onClick={() => onRemove(item.id)}
                      title="Excluir exercício"
                      className="delete-button"
                    >🗑️</button>
                  </div>

                  <ExerciseTimer
                    exercise={item}
                    onUpdate={onUpdate}
                    isActive={isActive}
                    isResting={isResting}
                    restTimeLeft={restTimeLeft}
                    onFinished={() => handleFinished(index)}
                    onStart={() => handleStart(index)}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}