import { cx } from '@/utils/cx';
import type { ResearchStep } from '@/types';

interface Props {
  steps: ResearchStep[];
  active: number;
}

export function ResearchRail({ steps, active }: Props) {
  return (
    <ol className="rail" aria-label="Review steps">
      {steps.map((s, i) => (
        <li key={s.title} className={cx(i < active && 'passed', i === active && 'active')}>
          <a href={`#step-${i + 1}`}>{s.title}</a>
        </li>
      ))}
    </ol>
  );
}
