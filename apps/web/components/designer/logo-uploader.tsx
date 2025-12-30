'use client';

import { useCallback, useRef } from 'react';
import { UploadCloud } from 'lucide-react';
import { useDesignerStore } from '@/store/designer-store';

const MAX_SIZE = 1024 * 1024; // 1MB
const ACCEPTED = ['image/png', 'image/svg+xml'];

export const LogoUploader = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { logoPreview, setLogo } = useDesignerStore();

  const handleFiles = useCallback((fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;
    if (!ACCEPTED.includes(file.type) || file.size > MAX_SIZE) {
      alert('Vui lòng chọn PNG hoặc SVG dưới 1MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setLogo(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  }, [setLogo]);

  return (
    <section className="space-y-3">
      <div className="text-sm font-medium text-neutral-700">Logo trung tâm</div>
      <div
        className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center"
        onClick={() => inputRef.current?.click()}
      >
        {logoPreview ? (
          <img src={logoPreview} alt="Logo preview" className="h-16 w-16 rounded-full object-contain" />
        ) : (
          <>
            <UploadCloud className="mb-2 h-6 w-6 text-neutral-400" />
            <p className="text-sm font-semibold text-neutral-700">Kéo thả hoặc chọn logo</p>
            <p className="text-xs text-neutral-500">PNG / SVG, tối đa 1MB</p>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />
    </section>
  );
};
