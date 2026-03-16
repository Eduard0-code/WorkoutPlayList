import { useState, useEffect } from 'react'
import { Route, Routes, Link } from 'react-router'
import './pages/styles/buttons.css'
import { Home } from './pages/Home.tsx'
import { About } from './pages/About.tsx'
import { AddExercise } from './pages/AddExercie.tsx'
import type { Exercise } from './Types'

export default function App() {
  const [exercises, setExercises] = useState<Exercise[]>(() => {
    const saved = localStorage.getItem('playlist_exercicios');
    if (!saved) return [];
    // Migrate old entries that may lack timer fields
    const parsed: Exercise[] = JSON.parse(saved);
    return parsed.map(ex => ({
      ...ex,
      timerDuration: ex.timerDuration ?? 30,
      totalTimeSpent: ex.totalTimeSpent ?? 0,
    }));
  });

  useEffect(() => {
    localStorage.setItem('playlist_exercicios', JSON.stringify(exercises));
  }, [exercises]);

  const addExercise = (name: string) => {
    const newExercise: Exercise = {
      id: crypto.randomUUID(),
      name: name.trim(),
      timerDuration: 30,
      totalTimeSpent: 0,
    };
    setExercises([...exercises, newExercise]);
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter(exercise => exercise.id !== id));
  };

  const updateExercise = (id: string, updates: Partial<Exercise>) => {
    setExercises(prev =>
      prev.map(ex => ex.id === id ? { ...ex, ...updates } : ex)
    );
  };

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/add-exercise">Novo Exercício</Link>
      </nav>
      <Routes>
        <Route index element={
          <Home
            exercises={exercises}
            onRemove={removeExercise}
            onUpdate={updateExercise}
          />
        } />
        <Route path="about" element={<About />} />
        <Route path="add-exercise" element={<AddExercise onAdd={addExercise} />} />
      </Routes>
    </div>
  )
}