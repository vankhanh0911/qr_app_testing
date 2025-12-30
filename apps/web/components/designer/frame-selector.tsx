'use client';

import { useDesignerStore } from '@/store/designer-store';
import type { FrameStyle } from '@qr-generator/types';
import { Card } from '@qr-generator/ui';
import { cn } from '@/lib/utils';

const FRAME_STYLES: { id: FrameStyle; label: string; description: string }[] = [
  { id: 'rounded', label: 'Rounded', description: 'Bo góc mềm mại với viền nổi bật' },
  { id: 'classic', label: 'Classic', description: 'Khung vuông cổ điển với nhãn Scan me' },
  { id: 'diamond', label: 'Diamond', description: 'Các góc hình thoi độc đáo' },
  { id: 'minimal', label: 'Minimal', description: 'Chỉ viền mảnh, tập trung vào QR' }
];

export const FrameSelector = () => {
  const { frameStyle, setFrameStyle, label, setLabel } = useDesignerStore();

  return (
    <section className="space-y-4">
      <header>
        <p className="text-sm font-medium text-neutral-700">Khung QR</p>
        <p className="text-xs text-neutral-500">Chọn khung và chỉnh sửa nhãn bên dưới.</p>
      </header>
      <div className="grid grid-cols-2 gap-3">
        {FRAME_STYLES.map((style) => (
          <button
            key={style.id}
            type="button"
            onClick={() => setFrameStyle(style.id)}
            className={cn(
              'text-left',
              frameStyle === style.id ? 'text-blue-600' : 'text-neutral-700'
            )}
          >
            <Card
              className={cn(
                'h-full w-full border-2 text-sm transition',
                frameStyle === style.id ? 'border-blue-500 shadow-md' : 'border-transparent'
              )}
            >
              <p className="font-semibold">{style.label}</p>
              <p className="text-xs text-neutral-500">{style.description}</p>
            </Card>
          </button>
        ))}
      </div>
      <label className="text-xs font-medium text-neutral-500" htmlFor="frame-label">
        Nhãn khung (ví dụ: Scan me)
      </label>
      <input
        id="frame-label"
        type="text"
        className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        value={label}
        onChange={(event) => setLabel(event.target.value)}
      />
    </section>
  );
};
