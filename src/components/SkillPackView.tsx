import React, { useState } from 'react';
import {
  Archive,
  Check,
  Copy,
  Download,
  FileCode,
  FileText,
} from 'lucide-react';
import {
  AI_INVOCATION_PROMPT,
  SKILL_FILES,
  downloadSkillZip,
  downloadTextFile,
} from '../data/skillPack';
import { useToast } from './ToastProvider';

export const SkillPackView: React.FC = () => {
  const { toast } = useToast();
  const [selectedId, setSelectedId] = useState<string>(SKILL_FILES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const activeFile =
    SKILL_FILES.find((f) => f.id === selectedId) ?? SKILL_FILES[0];

  const copyContent = (key: string, value: string) => {
    void navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
    toast.info(
      'Tersalin ke Clipboard',
      key === 'prompt'
        ? 'Prompt pemanggil loka-tech-motion berhasil disalin.'
        : `Isi berkas ${activeFile.path} berhasil disalin.`
    );
  };

  const handleExportZip = async () => {
    setIsExporting(true);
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
          : 'Terjadi kesalahan saat mengemas bundel ZIP.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
            Universal AI Skill Bundle · loka-tech-motion ({SKILL_FILES.length}{' '}
            Berkas)
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Paket Skill AI: Tech-Explainer Blueprint 9:16
          </h1>
          <p className="text-xs text-slate-400 mt-1.5">
            Panduan lengkap gaya visual blueprint gelap, sinkronisasi BPM,
            ExtendScript After Effects, dan starter template Remotion.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportZip}
          disabled={isExporting}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Archive className="w-4 h-4" />
          {isExporting ? 'Mengemas ZIP...' : 'Unduh loka-tech-motion-skill.zip'}
        </button>
      </div>

      {/* Prompt Pemanggil Skill */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-50">
              Cara Memanggil Skill{' '}
              <span className="font-mono text-sky-400">loka-tech-motion</span>{' '}
              di AI Agent
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Ekstrak ZIP ke folder skills AI Anda (mis.
              `.claude/skills/loka-tech-motion/`), lalu gunakan prompt pemanggil
              berikut.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyContent('prompt', AI_INVOCATION_PROMPT)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedKey === 'prompt' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copiedKey === 'prompt'
              ? 'Prompt Tersalin'
              : 'Salin Prompt Pemanggil'}
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-[#09111E] border border-white/10 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
          {AI_INVOCATION_PROMPT}
        </pre>
      </section>

      {/* Penjelajah File Skill */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Daftar File */}
        <div className="lg:col-span-4 bg-[#101B2E] border border-white/10 rounded-xl p-4 space-y-2">
          <div className="px-2 pb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/10">
            /skills/loka-tech-motion/ ({SKILL_FILES.length} Berkas)
          </div>
          <div className="space-y-1 pt-1">
            {SKILL_FILES.map((file) => {
              const active = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setSelectedId(file.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-500/15 border-sky-400/50 text-slate-50'
                      : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold">
                    {file.language === 'markdown' ? (
                      <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    ) : (
                      <FileCode className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    )}
                    <span className="truncate">{file.path}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 pl-5">
                    {file.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Viewer Konten File */}
        <div className="lg:col-span-8 bg-[#101B2E] border border-white/10 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="text-xs font-mono text-sky-400">
                loka-tech-motion/{activeFile.path}
              </div>
              <h3 className="text-lg font-bold text-slate-50 mt-0.5">
                {activeFile.title}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copyContent(activeFile.id, activeFile.content)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09111E] border border-white/15 text-xs font-medium text-slate-200 hover:border-white/30 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === activeFile.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === activeFile.id ? 'Tersalin' : 'Salin Isi'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const filename =
                    activeFile.path.split('/').pop() || 'skill-file.txt';
                  downloadTextFile(filename, activeFile.content);
                  toast.success(
                    'Berkas Skill Diunduh',
                    `File ${filename} berhasil disimpan.`
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-semibold hover:bg-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Unduh Berkas
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-[#09111E] border border-white/10 text-xs font-mono text-slate-200 overflow-x-auto max-h-[560px] leading-relaxed whitespace-pre-wrap">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
