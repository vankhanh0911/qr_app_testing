'use client';

import type { EyeStyle } from '@qr-generator/types';
import { useDesignerStore } from '@/store/designer-store';

const eyeStyles: { id: EyeStyle; label: string }[] = [
  { id: 'square', label: 'Vuông' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'circle', label: 'Tròn' }
];

export const EyeSelector = () => {
  const { eyeStyle, setEyeStyle } = useDesignerStore();

  return (
    <section className="space-y-3">
      <p className="text-sm font-medium text-neutral-700">Kiểu góc (Eyes)</p>
      <div className="grid grid-cols-3 gap-2 text-sm">
        {eyeStyles.map((style) => (
          <button
            key={style.id}
            type="button"
            className={`rounded-xl border px-3 py-2 ${
              style.id === eyeStyle ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-neutral-200'
            }`}
            onClick={() => setEyeStyle(style.id)}
          >
            {style.label}
          </button>
        ))}
      </div>
    </section>
  );
};
