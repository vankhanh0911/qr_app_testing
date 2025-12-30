'use client';

import { useEffect, useState } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { api } from '@/lib/api';
import { useDesignerStore } from '@/store/designer-store';

type Props = {
  presetId?: string;
};

export const PresetLoader = ({ presetId }: Props) => {
  const { data: session } = useSession();
  const loadPreset = useDesignerStore((state) => state.loadPreset);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!presetId) return;
    if (!session) {
      signIn();
      return;
    }
    if (!session.apiToken) {
      setError('Không có token đăng nhập để tải preset.');
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .getPreset(presetId, session.apiToken)
      .then((preset) => {
        if (cancelled) return;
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
        });
      })
      .catch(() => {
        if (cancelled) return;
        setError('Không thể tải preset này.');
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [presetId, session, loadPreset]);

  if (!presetId) return null;
  if (error) {
    return <p className="text-sm text-red-500">{error}</p>;
  }
  if (loading) {
    return <p className="text-sm text-neutral-500">Đang tải preset...</p>;
  }
  return null;
};
