import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';
import type { Stat as StatData } from '@/types';

export function Stat({ label, value }: StatData) {
  const [ref, seen] = useInView<HTMLElement>();
  const count = useCountUp(typeof value === 'number' ? value : 0, seen);
  return (
    <div>
      <dt>{label}</dt>
      <dd ref={ref}>{typeof value === 'number' ? count : value}</dd>
    </div>
  );
}
