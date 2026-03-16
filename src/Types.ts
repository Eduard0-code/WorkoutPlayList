export interface Exercise {
  id: string;
  name: string;
  timerDuration: number; // segundos configurados (ex: 30s)
  totalTimeSpent: number; // tempo total acumulado em segundos
}