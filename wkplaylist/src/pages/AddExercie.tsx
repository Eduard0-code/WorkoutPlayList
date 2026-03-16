import { useState } from 'react'
import { useNavigate } from 'react-router'
import { TextBox } from '../assets/TextBox'
import { ButtonA } from '../assets/Button'
import '../pages/styles/timer.css';

interface AddExerciseProps {
  onAdd: (name: string) => void;
}

export function AddExercise({ onAdd }: AddExerciseProps) {
  const [exerciseName, setExerciseName] = useState('');
  const navigate = useNavigate();

  const handleSave = () => {
    if (exerciseName.trim()) {
      onAdd(exerciseName);
      setExerciseName(''); // Limpa o campo
      navigate('/'); // Volta para a home para ver a lista
    }
  };

  return (
    <div>
      <h2>Adicionar Exercício</h2>
      <TextBox 
        label="Nome do Exercício" 
        value={exerciseName} 
        onChange={setExerciseName} 
      />
      <ButtonA 
        text="Salvar na Playlist" 
        onClick={handleSave} 
        title="Clique para salvar" 
      />
    </div>
  )
}