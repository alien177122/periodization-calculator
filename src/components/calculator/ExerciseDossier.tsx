import {MuscleMap} from '../MuscleMap';

interface ExerciseDossierProps {
  selectedExercise?: string;
}

/**
 * Досье упражнения в вкладке «Калькулятор»: карта стимула, инсайты,
 * роль/сравнение/норматив и режим сравнения двух упражнений.
 * Вся логика и данные живут в MuscleMap; обёртка оставлена как точка расширения.
 */
export function ExerciseDossier({selectedExercise}: ExerciseDossierProps) {
  return (
    <div className="pv-dossier">
      <MuscleMap key={selectedExercise ?? 'all'} selectedExercise={selectedExercise} />
    </div>
  );
}
