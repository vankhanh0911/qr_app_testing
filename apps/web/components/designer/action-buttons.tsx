'use client';

import { useState } from 'react';
import { Button } from '@qr-generator/ui';
import { BookmarkPlus, Download, Play } from 'lucide-react';
import { useDesignerStore } from '@/store/designer-store';
import { generateClientQr, triggerDownload } from '@/lib/qr-client';
import { api } from '@/lib/api';
import { useSession, signIn } from 'next-auth/react';
import { useSWRConfig } from 'swr';

export const ActionButtons = () => {
  const { mutate } = useSWRConfig();
  const { data: session } = useSession();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const {
    payload,
    payloadType,
    frameStyle,
    eyeStyle,
    palette,
    label,
    logoPreview,
    logoUrl,
    analytics,
    trackingUrl,
    presetId,
    presetName,
    loadPreset,
    setAnalytics,
    setLogoUrl
  } = useDesignerStore((state) => ({
    payload: state.payload,
    payloadType: state.payloadType,
    frameStyle: state.frameStyle,
    eyeStyle: state.eyeStyle,
    palette: state.palette,
    label: state.label,
    logoPreview: state.logoPreview,
    logoUrl: state.logoUrl,
    analytics: state.analytics,
    trackingUrl: state.trackingUrl,
    presetId: state.presetId,
    presetName: state.presetName,
    loadPreset: state.loadPreset,
    setAnalytics: state.setAnalytics,
    setLogoUrl: state.setLogoUrl
  }));

  const buildRequest = (logoOverride?: string) => ({
    payloadType,
    payload,
    frameStyle,
    palette,
    eyeStyle,
    label,
    logoUrl: logoOverride ?? logoUrl
  });

  const ensureLogoUploaded = async () => {
    if (logoUrl) {
      return logoUrl;
    }
    if (!logoPreview?.startsWith('data:') || !session?.apiToken) {
      return undefined;
    }
    const uploaded = await api.uploadLogo(logoPreview, session.apiToken);
    setLogoUrl(uploaded.url);
    return uploaded.url;
  };

  const handleDownload = async (format: 'svg' | 'png') => {
    setIsGenerating(true);
    try {
      const request = buildRequest();
      const qrData = trackingUrl ?? request.payload;
      const { svg, png } = await generateClientQr({ ...request, payload: qrData });
      const blob = format === 'svg' ? svg : png;
      triggerDownload(blob, `qr-${format}-${Date.now()}.${format}`);
    } catch (error) {
      console.error('Failed to generate QR', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!session?.apiToken) {
      signIn();
      return;
    }

    setIsSaving(true);
    try {
      const uploadedLogoUrl = await ensureLogoUploaded();
      let saved;
      if (presetId) {
        saved = await api.updatePreset(presetId, buildRequest(uploadedLogoUrl), session.apiToken);
      } else {
        const defaultName = presetName || `QR ${new Date().toLocaleDateString('vi-VN')}`;
        const name = window.prompt('Đặt tên cho QR này', defaultName);
        if (!name) {
          setIsSaving(false);
          return;
        }
        saved = await api.savePreset({ name, ...buildRequest(uploadedLogoUrl) }, session.apiToken);
      }
      loadPreset({
        presetId: saved.id,
        presetName: saved.name,
        payload: saved.payload,
        payloadType: saved.payloadType,
        frameStyle: saved.frameStyle,
        eyeStyle: saved.eyeStyle,
        palette: saved.palette,
        label: saved.label ?? label,
        logoUrl: saved.logoUrl,
        trackingUrl: saved.trackingUrl ?? trackingUrl,
        analytics: saved.analytics ?? analytics,
        collaborators: saved.collaborators
      });
      if (saved.analytics) {
        setAnalytics(saved.analytics);
      }
      mutate(['presets', session.apiToken]);
      alert(presetId ? 'Đã lưu thay đổi!' : 'Đã lưu preset!');
    } catch (error) {
      console.error('Failed to save preset', error);
      alert('Không thể lưu preset, vui lòng thử lại.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <Button
        variant="primary"
        className="flex-1"
        disabled={isGenerating}
        onClick={() => handleDownload('svg')}
      >
        <Play className="mr-2 h-4 w-4" /> Tạo mã QR (SVG)
      </Button>
      <Button
        variant="secondary"
        className="flex-1"
        disabled={isGenerating}
        onClick={() => handleDownload('png')}
      >
        <Download className="mr-2 h-4 w-4" /> Tải xuống PNG
      </Button>
      <Button
        variant="ghost"
        className="flex-1 border border-dashed border-neutral-300"
        disabled={isSaving}
        onClick={handleSave}
      >
        <BookmarkPlus className="mr-2 h-4 w-4" /> {isSaving ? 'Đang lưu...' : 'Lưu preset'}
      </Button>
    </div>
  );
};
