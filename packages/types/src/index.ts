export type QrPayloadType = 'url' | 'text';

export type ColorPalette = {
  frame: string;
  background: string;
  modules: string;
  eyes: string;
};

export type FrameStyle = 'classic' | 'rounded' | 'diamond' | 'minimal';
export type EyeStyle = 'square' | 'circle' | 'rounded';

export type QrPreset = {
  id: string;
  name: string;
  payloadType: QrPayloadType;
  payload: string;
  frameStyle: FrameStyle;
  eyeStyle: EyeStyle;
  palette: ColorPalette;
  label: string;
  logoUrl?: string;
  ownerId: string;
  collaborators: Collaborator[];
  analytics?: AnalyticsSnapshot;
  trackingUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type CollaboratorRole = 'owner' | 'editor' | 'viewer';

export type Collaborator = {
  userId: string;
  email: string;
  role: CollaboratorRole;
};

export type AnalyticsSnapshot = {
  totalScans: number;
  lastScanAt?: string;
  sparkline: number[]; // last 7 days
};

export type GenerateQrRequest = {
  payloadType: QrPayloadType;
  payload: string;
  frameStyle: FrameStyle;
  palette: ColorPalette;
  eyeStyle: EyeStyle;
  label?: string;
  logoUrl?: string;
};

export type GenerateQrResponse = {
  svg: string;
  png: string; // base64
};

export type SavePresetRequest = GenerateQrRequest & {
  name: string;
};
