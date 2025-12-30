import type {
  AnalyticsSnapshot,
  GenerateQrRequest,
  GenerateQrResponse,
  QrPreset,
  SavePresetRequest
} from '@qr-generator/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:4000/api';

async function request<T>(path: string, token: string | undefined, init?: RequestInit): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init?.headers as Record<string, string> | undefined)
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    ...init,
    headers
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  return (await response.json()) as T;
}

export const api = {
  generateQr: (payload: GenerateQrRequest, token?: string) =>
    request<GenerateQrResponse>(
      '/qr/generate',
      token,
      {
        method: 'POST',
        body: JSON.stringify(payload)
      }
    ),
  listPresets: (token?: string) => request<QrPreset[]>('/presets', token),
  savePreset: (body: SavePresetRequest, token: string) =>
    request<QrPreset>('/presets', token, {
      method: 'POST',
      body: JSON.stringify(body)
    }),
  updatePreset: (presetId: string, body: Partial<SavePresetRequest>, token: string) =>
    request<QrPreset>(`/presets/${presetId}`, token, {
      method: 'PATCH',
      body: JSON.stringify(body)
    }),
  getPreset: (presetId: string, token: string) =>
    request<QrPreset>(`/presets/${presetId}`, token),
  getAnalytics: (presetId: string, token: string) =>
    request<AnalyticsSnapshot>(`/analytics/summary/${presetId}`, token),
  uploadLogo: (data: string, token: string) =>
    request<{ url: string }>(`/assets/upload`, token, {
      method: 'POST',
      body: JSON.stringify({ data })
    })
};
