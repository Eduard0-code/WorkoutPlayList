import { useState, useEffect, useRef } from 'react';
import type { Exercise } from '../Types';
import '../pages/styles/timer.css';

interface ExerciseTimerProps {
  exercise: Exercise;
  onUpdate: (id: string, updates: Partial<Exercise>) => void;
  isActive: boolean;
  isResting: boolean;
  restTimeLeft: number;
  onFinished: () => void;
  onStart: () => void;
}

export function ExerciseTimer({
  exercise,
  onUpdate,
  isActive,
  isResting,
  restTimeLeft,
  onFinished,
  onStart,
}: ExerciseTimerProps) {
  const [timeLeft, setTimeLeft] = useState(exercise.timerDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [draftDuration, setDraftDuration] = useState(exercise.timerDuration);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const accumulatedRef = useRef(0);
  const finishedRef = useRef(false);

  // Descanso acabou → começa automaticamente
  useEffect(() => {
    if (isActive && !isResting) {
      finishedRef.current = false;
      setTimeLeft(exercise.timerDuration);
      accumulatedRef.current = 0;
      setIsRunning(true);
    }
  }, [isActive, isResting]);

  // Perdeu o foco → para
  useEffect(() => {
    if (!isActive && !isResting) {
      setIsRunning(false);
    }
  }, [isActive]);

  // Sync duração externa
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(exercise.timerDuration);
      setDraftDuration(exercise.timerDuration);
    }
  }, [exercise.timerDuration]);

  // Tick
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            if (!finishedRef.current) {
              finishedRef.current = true;
              const spent = accumulatedRef.current + 1;
              onUpdate(exercise.id, { totalTimeSpent: exercise.totalTimeSpent + spent });
              accumulatedRef.current = 0;
              onFinished();
            }
            return 0;
          }
          accumulatedRef.current += 1;
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning]);

  const handleStartPause = () => {
    if (timeLeft === 0 || isResting) return;
    if (!isRunning) onStart();
    setIsRunning(r => !r);
  };

  const handleReset = () => {
    if (isRunning) {
      const partial = exercise.timerDuration - timeLeft;
      if (partial > 0) onUpdate(exercise.id, { totalTimeSpent: exercise.totalTimeSpent + partial });
    }
    setIsRunning(false);
    finishedRef.current = false;
    accumulatedRef.current = 0;
    setTimeLeft(exercise.timerDuration);
  };

  const handleSaveDuration = () => {
    const clamped = Math.max(5, Math.min(3600, draftDuration));
    onUpdate(exercise.id, { timerDuration: clamped });
    setTimeLeft(clamped);
    setIsEditing(false);
    setIsRunning(false);
    accumulatedRef.current = 0;
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const formatTotal = (s: number) => {
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return sec > 0 ? `${m}m ${sec}s` : `${m}m`;
  };

  const progress = exercise.timerDuration > 0 ? timeLeft / exercise.timerDuration : 0;
  const circumference = 2 * Math.PI * 28;
  const dashOffset = circumference * (1 - progress);
  const isDone = timeLeft === 0 && !isResting && !isActive;

  return (
    <div className={`exercise-timer${isDone ? ' done' : ''}${isRunning ? ' running' : ''}${isResting ? ' resting' : ''}`}>

      {isResting && (
        <div className="rest-overlay">
          <span className="rest-label">Descansando</span>
          <span className="rest-countdown">{restTimeLeft}s</span>
        </div>
      )}

      <div className="timer-ring-wrap">
        <svg className="timer-ring" viewBox="0 0 64 64">
          <circle className="ring-bg" cx="32" cy="32" r="28" />
          <circle
            className="ring-progress"
            cx="32" cy="32" r="28"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: isRunning ? 'stroke-dashoffset 1s linear' : 'none' }}
          />
        </svg>
        <span className="timer-display">{formatTime(timeLeft)}</span>
      </div>

      <div className="timer-controls">
        <button
          className={`timer-btn ${isRunning ? 'pause' : 'play'}${isDone || isResting ? ' disabled' : ''}`}
          onClick={handleStartPause}
          title={isRunning ? 'Pausar' : 'Iniciar'}
          disabled={isDone || isResting}
        >
          {isRunning ? '⏸' : '▶'}
        </button>
        <button className="timer-btn reset" onClick={handleReset} title="Reiniciar">⫴</button>
        <button
          className="timer-btn edit"
          onClick={() => { setIsEditing(e => !e); setIsRunning(false); }}
          title="Configurar duração"
        >⚙</button>
      </div>

      {isEditing && (
        <div className="timer-edit">
          <label>Duração (segundos)</label>
          <div className="timer-edit-row">
            <input
              type="number" min={5} max={3600}
              value={draftDuration}
              onChange={e => setDraftDuration(Number(e.target.value))}
            />
            <button className="timer-save-btn" onClick={handleSaveDuration}>OK</button>
          </div>
        </div>
      )}

      <div className="timer-total">
        Total: <strong>{formatTotal(exercise.totalTimeSpent)}</strong>
      </div>
    </div>
  );
}