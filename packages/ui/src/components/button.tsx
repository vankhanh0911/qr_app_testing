'use client';

import * as React from 'react';
import clsx from 'clsx';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';
    const variants: Record<ButtonProps['variant'], string> = {
      primary: 'bg-blue-600 text-white hover:bg-blue-500 focus-visible:outline-blue-600',
      secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus-visible:outline-neutral-300',
      ghost: 'bg-transparent text-neutral-900 hover:bg-neutral-100 focus-visible:outline-neutral-200'
    };

    return (
      <button ref={ref} className={clsx(base, variants[variant], className)} {...props} />
    );
  }
);

Button.displayName = 'Button';
