 'use client';

import QRCodeStyling from 'qr-code-styling';
import type { GenerateQrRequest } from '@qr-generator/types';

export async function generateClientQr(options: GenerateQrRequest) {
  const instance = new QRCodeStyling({
    width: 1024,
    height: 1024,
    type: 'svg',
    data: options.payload,
    backgroundOptions: {
      color: options.palette.background
    },
    dotsOptions: {
      color: options.palette.modules
    },
    cornersSquareOptions: {
      color: options.palette.eyes
    },
    image: options.logoUrl
  });

  const svg = await instance.getRawData('svg');
  const png = await instance.getRawData('png');

  const svgBlob = svg instanceof Blob ? svg : new Blob([svg], { type: 'image/svg+xml' });
  const pngBlob = png instanceof Blob ? png : new Blob([png], { type: 'image/png' });

  return { svg: svgBlob, png: pngBlob };
}

export function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
