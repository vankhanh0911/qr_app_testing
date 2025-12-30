import { Header } from '@/components/header';
import { PayloadForm } from '@/components/designer/payload-form';
import { FrameSelector } from '@/components/designer/frame-selector';
import { ColorControls } from '@/components/designer/color-controls';
import { EyeSelector } from '@/components/designer/eye-selector';
import { LogoUploader } from '@/components/designer/logo-uploader';
import { CollaboratorPanel } from '@/components/designer/collaborator-panel';
import { AnalyticsPanel } from '@/components/designer/analytics-panel';
import { PreviewPanel } from '@/components/designer/preview-panel';
import { ActionButtons } from '@/components/designer/action-buttons';
import { PresetLibrary } from '@/components/designer/preset-library';
import { PresetLoader } from '@/components/designer/preset-loader';

type PageProps = {
  searchParams?: {
    preset?: string;
  };
};

export default function Page({ searchParams }: PageProps = {}) {
  const presetId = searchParams?.preset;
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[380px_1fr]">
          {presetId ? (
            <div className="lg:col-span-2">
              <PresetLoader presetId={presetId} />
            </div>
          ) : null}
          <aside className="space-y-6">
            <PayloadForm />
            <FrameSelector />
            <ColorControls />
            <EyeSelector />
            <LogoUploader />
            <ActionButtons />
          </aside>
          <section className="space-y-6">
            <PreviewPanel />
            <AnalyticsPanel />
            <PresetLibrary />
            <CollaboratorPanel />
          </section>
        </div>
      </main>
    </div>
  );
}
