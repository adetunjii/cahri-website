import { statusLabel } from '@/data/content';
import { cx } from '@/utils/cx';
import type { ResearchStep } from '@/types';

interface Props {
  step: ResearchStep;
  index: number;
}

export function ResearchStepPanel({ step, index }: Props) {
  return (
    <li
      className={cx('research-step', step.status === 'active' && 'research-step-current')}
      id={`step-${index + 1}`}
      aria-current={step.status === 'active' ? 'step' : undefined}
    >
      <span className="research-step-marker" aria-hidden="true">
        {step.status === 'complete' ? '✓' : index + 1}
      </span>
      <div className="research-step-copy">
        <div className="research-step-heading">
          <h4>{step.title}</h4>
          <span className="research-step-status">{statusLabel[step.status]}</span>
        </div>
        <p>{step.detail}</p>
      </div>
    </li>
  );
}
