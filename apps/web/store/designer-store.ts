'use client';

import { create } from 'zustand';
import type {
  AnalyticsSnapshot,
  ColorPalette,
  EyeStyle,
  FrameStyle,
  QrPayloadType
} from '@qr-generator/types';

const defaultPalette: ColorPalette = {
  frame: '#0f172a',
  background: '#ffffff',
  modules: '#0f172a',
  eyes: '#1d4ed8'
};

type Collaborator = { email: string; role: 'editor' | 'viewer'; userId?: string };

type DesignerData = {
  presetId?: string;
  presetName?: string;
  trackingUrl?: string;
  logoUrl?: string;
  payloadType: QrPayloadType;
  payload: string;
  frameStyle: FrameStyle;
  eyeStyle: EyeStyle;
  palette: ColorPalette;
  label: string;
  logoFile?: File;
  logoPreview?: string;
  collaborators: Collaborator[];
  analytics: AnalyticsSnapshot;
};

type DesignerActions = {
  setPayload: (payload: string) => void;
  setPayloadType: (type: QrPayloadType) => void;
  setFrameStyle: (style: FrameStyle) => void;
  setEyeStyle: (style: EyeStyle) => void;
  setColor: (key: keyof ColorPalette, value: string) => void;
  setLabel: (value: string) => void;
  setLogo: (file?: File, preview?: string) => void;
  setLogoUrl: (url: string) => void;
  setAnalytics: (analytics: AnalyticsSnapshot) => void;
  loadPreset: (
    data: Partial<Omit<DesignerData, 'analytics' | 'collaborators'>> & {
      collaborators?: Collaborator[];
      analytics?: AnalyticsSnapshot;
      logoUrl?: string;
    }
  ) => void;
};

export type DesignerState = DesignerData & DesignerActions;

const defaultAnalytics: AnalyticsSnapshot = {
  totalScans: 0,
  sparkline: [0, 0, 0, 0, 0, 0, 0]
};

export const useDesignerStore = create<DesignerState>((set) => ({
  presetId: undefined,
  presetName: undefined,
  trackingUrl: undefined,
  logoUrl: undefined,
  payloadType: 'url',
  payload: 'https://example.com',
  frameStyle: 'rounded',
  eyeStyle: 'rounded',
  palette: defaultPalette,
  label: 'Scan me',
  collaborators: [],
  analytics: { ...defaultAnalytics },
  setPayload: (payload) => set({ payload, trackingUrl: undefined }),
  setPayloadType: (payloadType) => set({ payloadType, trackingUrl: undefined }),
  setFrameStyle: (frameStyle) => set({ frameStyle }),
  setEyeStyle: (eyeStyle) => set({ eyeStyle }),
  setColor: (key, value) =>
    set((state) => ({
      palette: { ...state.palette, [key]: value }
    })),
  setLabel: (label) => set({ label }),
  setLogo: (logoFile, logoPreview) => set({ logoFile, logoPreview, logoUrl: undefined }),
  setLogoUrl: (logoUrl) => set({ logoUrl, logoPreview: logoUrl, logoFile: undefined }),
  setAnalytics: (analytics) => set({ analytics }),
  loadPreset: (data) =>
    set((state) => ({
      ...state,
      ...data,
      presetId: data.presetId ?? state.presetId,
      presetName: data.presetName ?? state.presetName,
      trackingUrl: data.trackingUrl ?? state.trackingUrl,
      logoUrl: data.logoUrl ?? state.logoUrl,
      palette: data.palette ?? state.palette,
      analytics: data.analytics ?? state.analytics,
      collaborators: data.collaborators ?? state.collaborators,
      logoPreview: data.logoPreview ?? data.logoUrl ?? state.logoPreview
    }))
}));
