import { forwardRef } from 'react';
import { statusLabel } from '@/data/content';
import { cx } from '@/utils/cx';
import type { ResearchStep } from '@/types';

interface Props {
  step: ResearchStep;
  index: number;
  total: number;
  active: boolean;
}

export const ResearchStepPanel = forwardRef<HTMLElement, Props>(function ResearchStepPanel({ step, index, total, active }, ref) {
  return (
    <article ref={ref} className={cx('step', active && 'active')} id={`step-${index + 1}`}>
      <div className="meta">
        <span>Step {index + 1} of {total}</span>
        <span className={cx('status', step.status === 'active' && 'now')}>{statusLabel[step.status]}</span>
      </div>
      <h3>{step.title}</h3>
      <p>{step.summary}</p>
      {/* Placeholder: replace with the real content for this step. */}
      <div className="ph" aria-label="Placeholder content">
        <small>Placeholder: content for this step goes here.</small>
        <div className="sk blk" />
        <div className="sk" />
        <div className="sk" />
        <div className="sk" />
      </div>
    </article>
  );
});
