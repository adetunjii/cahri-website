import type { AnchorHTMLAttributes } from 'react';
import { cx } from '@/utils/cx';
import './Button.css';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'solid' | 'ghost';
}

export function Button({ variant = 'solid', className, children, ...rest }: ButtonProps) {
  return (
    <a className={cx('btn', variant === 'ghost' && 'ghost', className)} {...rest}>
      {children} <i aria-hidden="true">↗</i>
    </a>
  );
}
