'use client';

import { useDesignerStore } from '@/store/designer-store';
import { Button, Input } from '@qr-generator/ui';
import { Clipboard, Link2 } from 'lucide-react';
import { useCallback } from 'react';

export const PayloadForm = () => {
  const { payload, payloadType, setPayload, setPayloadType } = useDesignerStore();

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(payload);
    } catch (error) {
      console.error('Failed to copy payload', error);
    }
  }, [payload]);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-neutral-700">
          <Link2 className="h-4 w-4" />
          Nội dung QR
        </div>
        <div className="flex gap-2 text-xs">
          {(['url', 'text'] as const).map((type) => (
            <button
              key={type}
              type="button"
              className={`rounded-full px-3 py-1 capitalize ${
                payloadType === type ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-600'
              }`}
              onClick={() => setPayloadType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      <Input
        aria-label="QR payload"
        value={payload}
        onChange={(event) => setPayload(event.target.value)}
        placeholder={payloadType === 'url' ? 'https://example.com' : 'Nội dung bất kỳ'}
      />
      <Button variant="secondary" className="w-full" onClick={handleCopy}>
        <Clipboard className="mr-2 h-4 w-4" /> Sao chép nội dung
      </Button>
    </section>
  );
};
