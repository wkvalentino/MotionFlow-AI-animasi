import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { VideoBreakdownView } from './components/VideoBreakdownView';
import {
  BeatSyncPreviewerView,
  ExternalPresetPayload,
} from './components/BeatSyncPreviewerView';
import { RhythmAndAeView } from './components/RhythmAndAeView';
import { SkillPackView } from './components/SkillPackView';
import { ContentIdeasAndExportView } from './components/ContentIdeasAndExportView';
import { VoiceCloningView } from './components/VoiceCloningView';
import { ToastProvider, useToast } from './components/ToastProvider';
import { downloadSkillZip } from './data/skillPack';

type ActiveSection =
  | 'breakdown'
  | 'previewer'
  | 'voice-cloning'
  | 'rhythm'
  | 'skill'
  | 'ideas';

const NAV_ITEMS: { id: ActiveSection; label: string }[] = [
  { id: 'breakdown', label: 'Bedah Video' },
  { id: 'previewer', label: 'Previewer' },
  { id: 'voice-cloning', label: 'Voice Cloning' },
  { id: 'rhythm', label: 'Alur Ritme' },
  { id: 'skill', label: 'Paket Skill' },
  { id: 'ideas', label: 'Ide & Ekspor' },
];

function AppShell() {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState<ActiveSection>('previewer');
  const [isDownloading, setIsDownloading] = useState(false);
  const [pendingPreset, setPendingPreset] = useState<ExternalPresetPayload | null>(
    null
  );
  const [pendingVoiceSample, setPendingVoiceSample] = useState<{
    url: string;
    label: string;
  } | null>(null);

  const handlePresetApplied = useCallback(() => {
    setPendingPreset(null);
  }, []);

  const handleVoiceSampleApplied = useCallback(() => {
    setPendingVoiceSample(null);
  }, []);

  const handleUseInPreviewer = useCallback(
    (payload: { url: string; label: string }) => {
      setPendingVoiceSample(payload);
      setActiveSection('previewer');
    },
    []
  );

  useEffect(() => {
    const handleLoadPreset = (e: Event) => {
      const customEvent = e as CustomEvent<ExternalPresetPayload>;
      if (customEvent.detail) {
        setPendingPreset(customEvent.detail);
        setActiveSection('previewer');
      }
    };
    window.addEventListener('motionforge-load-preset', handleLoadPreset);
    return () => {
      window.removeEventListener('motionforge-load-preset', handleLoadPreset);
    };
  }, []);

  const handleHeaderExport = async () => {
    setIsDownloading(true);
    try {
      await downloadSkillZip();
      toast.success(
        'Ekspor Skill Berhasil',
        'Paket loka-tech-motion-skill.zip berhasil diunduh.'
      );
    } catch (err: unknown) {
      toast.error(
        'Gagal Ekspor Skill (.zip)',
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengemas paket skill.'
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col tech-blueprint-bg text-slate-100">
      {/* Top Bar 3-Zona Sesuai Kontrak Navigasi */}
      <header className="sticky top-0 z-50 bg-[#09111E]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zona 1: Brand Wordmark Tunggal */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('breakdown');
            }}
            className="text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0"
          >
            MotionForge Studio
          </a>

          {/* Zona 2: Tautan Navigasi Satu Baris */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-sky-400 border-sky-400 font-semibold'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-white/25'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: 1 Aksi Primer */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleHeaderExport}
              disabled={isDownloading}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="w-3.5 h-3.5" />
              {isDownloading ? 'Menyiapkan...' : 'Ekspor Skill (.zip)'}
            </button>
          </div>
        </div>

        {/* Navigasi Mobile */}
        <div className="md:hidden border-t border-white/10 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        {activeSection === 'breakdown' && <VideoBreakdownView />}
        {activeSection === 'previewer' && (
          <BeatSyncPreviewerView
            pendingPreset={pendingPreset}
            onPresetApplied={handlePresetApplied}
            pendingVoiceSample={pendingVoiceSample}
            onVoiceSampleApplied={handleVoiceSampleApplied}
          />
        )}
        {activeSection === 'voice-cloning' && (
          <VoiceCloningView onUseInPreviewer={handleUseInPreviewer} />
        )}
        {activeSection === 'rhythm' && <RhythmAndAeView />}
        {activeSection === 'skill' && <SkillPackView />}
        {activeSection === 'ideas' && <ContentIdeasAndExportView />}
      </main>

      {/* Footer Minimalis */}
      <footer className="border-t border-white/10 py-6 px-4 sm:px-8">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            MotionForge Studio · Referensi Gaya Loka Tech-Explainer 9:16
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('previewer')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Buka Previewer Remotion
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('voice-cloning')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Voice Cloning
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveSection('ideas')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Ekspor Karakter
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  );
}
