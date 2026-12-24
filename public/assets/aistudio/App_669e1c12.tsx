import { SatirePreviewPanel } from './components/SatirePreviewPanel';
import { ToastProvider } from './components/ToastProvider';

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col tech-blueprint-bg text-slate-100">
      {/* Header Tunggal Minimalis */}
      <header className="sticky top-0 z-50 bg-[#09111E]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap">
              Studio Animasi
            </span>
            <span className="hidden sm:inline text-xs text-slate-400 truncate">
              Pekerjaan yang Katanya Aman dari AI
            </span>
          </div>
          <span className="text-xs font-mono text-amber-400 shrink-0">
            9:16 · 24 FPS · 77,3d
          </span>
        </div>
      </header>

      {/* Ruang Kerja Utama: Video Animasi & Galeri Aset */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <SatirePreviewPanel />
      </main>

      {/* Footer Bersih */}
      <footer className="border-t border-white/10 py-5 px-4 sm:px-8">
        <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span>Studio Animasi · Human-in-the-Loop</span>
          <span>6 Babak Animasi · Voice-Over Indonesia · Siap Ekspor MP4</span>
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
