import { PetriDish } from './PetriDish';
import { ResearchChip } from './ResearchChip';
import './PetriDish.css';

export function PetriStage() {
  return (
    <div className="stage">
      <p className="tip">Tap the dish to grow the culture.</p>
      <PetriDish />
      <ResearchChip />
    </div>
  );
}
