'use client';

import { ColorSwatch, Input } from '@qr-generator/ui';
import { useDesignerStore } from '@/store/designer-store';

const paletteKeys = [
  { key: 'frame', label: 'Màu khung' },
  { key: 'background', label: 'Nền' },
  { key: 'modules', label: 'Họa tiết QR' },
  { key: 'eyes', label: 'Viền mắt QR' }
] as const;

const suggestions = ['#0f172a', '#2563eb', '#10b981', '#f97316', '#f43f5e', '#facc15', '#1f2937'];

export const ColorControls = () => {
  const { palette, setColor } = useDesignerStore();

  return (
    <section className="space-y-4">
      <header>
        <p className="text-sm font-medium text-neutral-700">Màu sắc</p>
        <p className="text-xs text-neutral-500">Đảm bảo độ tương phản để QR dễ quét.</p>
      </header>
      {paletteKeys.map((item) => (
        <div key={item.key} className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-neutral-500">
            {item.label}
            <span>{palette[item.key]}</span>
          </div>
          <div className="flex items-center gap-2">
            <Input
              type="color"
              value={palette[item.key]}
              className="h-10 w-14 cursor-pointer"
              onChange={(e) => setColor(item.key, e.target.value)}
            />
            <Input
              value={palette[item.key]}
              onChange={(e) => setColor(item.key, e.target.value)}
              className="font-mono"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((color) => (
              <ColorSwatch
                key={`${item.key}-${color}`}
                color={color}
                active={palette[item.key] === color}
                onSelect={(value) => setColor(item.key, value)}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
