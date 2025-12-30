import * as React from 'react';
import clsx from 'clsx';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  padding?: 'sm' | 'md' | 'lg';
};

export const Card = ({ className, padding = 'md', ...props }: CardProps) => {
  const paddings: Record<Required<CardProps>['padding'], string> = {
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  return (
    <div
      className={clsx(
        'rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900',
        paddings[padding],
        className
      )}
      {...props}
    />
  );
};
