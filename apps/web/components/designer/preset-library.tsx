'use client';

import useSWR from 'swr';
import { Layers, RefreshCw } from 'lucide-react';
import { Button } from '@qr-generator/ui';
import { api } from '@/lib/api';
import { useDesignerStore } from '@/store/designer-store';
import { useSession, signIn } from 'next-auth/react';

export const PresetLibrary = () => {
  const { data: session } = useSession();
  const {
    data,
    error,
    isLoading,
    mutate
  } = useSWR(
    session?.apiToken ? ['presets', session.apiToken] : null,
    ([, token]) => api.listPresets(token)
  );
  const loadPreset = useDesignerStore((state) => state.loadPreset);

  if (!session) {
    return (
      <section className="rounded-2xl border border-dashed border-neutral-300 p-4 text-sm text-neutral-600">
        <p className="font-semibold">Đăng nhập để quản lý preset</p>
        <p>Hãy đăng nhập để lưu và truy cập các QR đã tạo.</p>
        <Button className="mt-3" onClick={() => signIn()}>
          Đăng nhập
        </Button>
      </section>
    );
  }

  return (
    <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-blue-500" />
          <div>
            <p className="text-sm font-semibold text-neutral-800">Preset đã lưu</p>
            <p className="text-xs text-neutral-500">Chọn để tiếp tục chỉnh sửa & xem analytics</p>
          </div>
        </div>
        <button
          type="button"
          className="text-xs text-blue-600 underline"
          onClick={() => mutate()}
        >
          Làm mới
        </button>
      </header>
      {isLoading && (
        <p className="flex items-center gap-2 text-sm text-neutral-500">
          <RefreshCw className="h-4 w-4 animate-spin" /> Đang tải preset...
        </p>
      )}
      {error && <p className="text-sm text-red-500">Không thể tải preset.</p>}
      {!isLoading && data && data.length === 0 && (
        <p className="text-sm text-neutral-500">Chưa có preset nào được lưu.</p>
      )}
      <ul className="space-y-3">
        {data?.map((preset) => (
          <li
            key={preset.id}
            className="rounded-xl border border-neutral-200 p-3 text-sm hover:border-blue-400"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-neutral-800">{preset.name}</p>
                <p className="text-xs text-neutral-500">
                  {preset.analytics?.totalScans ?? 0} lượt quét · cập nhật{' '}
                  {new Date(preset.updatedAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
              <Button
                variant="secondary"
                onClick={() =>
                  loadPreset({
                    presetId: preset.id,
                    presetName: preset.name,
                    payload: preset.payload,
                    payloadType: preset.payloadType,
                    frameStyle: preset.frameStyle,
                    eyeStyle: preset.eyeStyle,
                    palette: preset.palette,
                    label: preset.label ?? 'Scan me',
                    logoUrl: preset.logoUrl,
                    trackingUrl: preset.trackingUrl,
                    collaborators: preset.collaborators,
                    analytics: preset.analytics
                  })
                }
              >
                Tải lên
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
