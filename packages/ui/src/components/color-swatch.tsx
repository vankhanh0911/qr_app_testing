'use client';

import clsx from 'clsx';

type ColorSwatchProps = {
  color: string;
  active?: boolean;
  onSelect?: (color: string) => void;
};

export const ColorSwatch = ({ color, active = false, onSelect }: ColorSwatchProps) => (
  <button
    type="button"
    aria-label={`Select color ${color}`}
    onClick={() => onSelect?.(color)}
    className={clsx(
      'h-8 w-8 rounded-full border-2 transition hover:scale-105 focus-visible:outline focus-visible:outline-2',
      active ? 'border-blue-500' : 'border-white'
    )}
    style={{ backgroundColor: color }}
  />
);
