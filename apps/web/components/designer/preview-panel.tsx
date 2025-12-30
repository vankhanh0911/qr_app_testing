'use client';

import { useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { useDesignerStore } from '@/store/designer-store';

export const PreviewPanel = () => {
  const qrContainerRef = useRef<HTMLDivElement | null>(null);
  const qrInstance = useRef<QRCodeStyling | null>(null);
  const { payload, payloadType, frameStyle, palette, eyeStyle, label, logoPreview, trackingUrl } =
    useDesignerStore();

  useEffect(() => {
    qrInstance.current = new QRCodeStyling({
      width: 320,
      height: 320,
      type: 'svg',
      data: payload,
      backgroundOptions: {
        color: palette.background
      },
      imageOptions: {
        crossOrigin: 'anonymous',
        margin: 10
      }
    });

    if (qrContainerRef.current) {
      qrInstance.current.append(qrContainerRef.current);
    }

    return () => {
      qrInstance.current = null;
      if (qrContainerRef.current) {
        qrContainerRef.current.innerHTML = '';
      }
    };
  }, []);

  useEffect(() => {
    if (!qrInstance.current) return;
    const qrData = trackingUrl ?? payload;

    qrInstance.current.update({
      data: qrData,
      dotsOptions: {
        type: frameStyle === 'diamond' ? 'dots' : eyeStyle === 'circle' ? 'dots' : 'rounded',
        color: palette.modules
      },
      cornersSquareOptions: {
        type: eyeStyle === 'square' ? 'square' : 'extra-rounded',
        color: palette.eyes
      },
      backgroundOptions: {
        color: palette.background
      },
      image: logoPreview ?? undefined
    });
  }, [payload, trackingUrl, payloadType, frameStyle, palette, eyeStyle, label, logoPreview]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
        <div ref={qrContainerRef} className="h-[320px] w-[320px]" aria-label="QR preview" />
        <p className="mt-4 text-center text-sm font-semibold text-neutral-700">{label}</p>
      </div>
      <div className="text-xs text-neutral-500">
        <p>URL gốc: {payload}</p>
        {trackingUrl ? <p>URL tracking: {trackingUrl}</p> : null}
      </div>
    </div>
  );
};
