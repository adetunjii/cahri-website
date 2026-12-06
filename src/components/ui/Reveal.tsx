import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { useInView } from '@/hooks/useInView';
import { cx } from '@/utils/cx';
import './Reveal.css';

type RevealProps<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, 'as' | 'className'>;

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal<T extends ElementType = 'div'>({ as, className, ...rest }: RevealProps<T>) {
  const Tag: ElementType = as ?? 'div';
  const [ref, seen] = useInView<HTMLElement>();
  return <Tag ref={ref} data-r="" className={cx(className, seen && 'in')} {...rest} />;
}
