import React, { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  GraduationCap,
  Link2,
  RotateCcw,
  School,
  Sparkles,
  Users,
} from 'lucide-react';
import { MascotCube, MascotExpression } from '../remotion/MascotCube';
import {
  AI_CAMP_FEATURED_CONCEPT,
  AI_CAMP_REFERRAL_STORAGE_KEY,
  DEFAULT_AI_CAMP_REFERRAL_LINK,
  resolveReferralText,
} from '../data/aiCampPromo';
import {
  DEFAULT_OUTRO_TEMPLATE,
  OutroTemplateConfig,
  OUTRO_TEMPLATE_UPDATED_EVENT,
  loadOutroTemplate,
  resetOutroTemplate,
  saveOutroTemplate,
} from '../data/outroTemplate';
import { useToast } from './ToastProvider';

const EXPRESSIONS: { id: MascotExpression; label: string }[] = [
  { id: 'neutral', label: 'Netral / Ramah' },
  { id: 'thinking', label: 'Berpikir / Penasaran' },
  { id: 'shocked', label: 'Kaget / Perhatian' },
  { id: 'coding', label: 'Fokus Ngoding' },
  { id: 'thumbsup', label: 'Jempol / Setuju' },
  { id: 'celebrate', label: 'Selebrasi Sukses' },
];

export const ContentIdeasAndExportView: React.FC = () => {
  const { toast } = useToast();
  const [selectedExpression, setSelectedExpression] =
    useState<MascotExpression>('neutral');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [referralLink, setReferralLink] = useState<string>(() => {
    if (typeof window === 'undefined') return DEFAULT_AI_CAMP_REFERRAL_LINK;
    return (
      window.localStorage.getItem(AI_CAMP_REFERRAL_STORAGE_KEY) ||
      DEFAULT_AI_CAMP_REFERRAL_LINK
    );
  });

  const [outroTemplate, setOutroTemplate] = useState<OutroTemplateConfig>(() =>
    loadOutroTemplate()
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const characterExportSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(AI_CAMP_REFERRAL_STORAGE_KEY, referralLink);
  }, [referralLink]);

  useEffect(() => {
    const handleOutroUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<OutroTemplateConfig>;
      if (customEvent.detail) {
        setOutroTemplate((prev) =>
          JSON.stringify(prev) === JSON.stringify(customEvent.detail)
            ? prev
            : customEvent.detail
        );
      }
    };
    window.addEventListener(OUTRO_TEMPLATE_UPDATED_EVENT, handleOutroUpdate);
    return () => {
      window.removeEventListener(
        OUTRO_TEMPLATE_UPDATED_EVENT,
        handleOutroUpdate
      );
    };
  }, []);

  const updateOutroTemplate = (patch: Partial<OutroTemplateConfig>) => {
    const next = { ...outroTemplate, ...patch };
    setOutroTemplate(next);
    saveOutroTemplate(next);
  };

  const activeReferral = referralLink.trim() || DEFAULT_AI_CAMP_REFERRAL_LINK;
  const concept = AI_CAMP_FEATURED_CONCEPT;
  const resolvedScript = resolveReferralText(
    concept.minimaxScriptTemplate,
    activeReferral
  );
  const resolvedCaption = resolveReferralText(
    concept.captionTemplate,
    activeReferral
  );

  const copyText = (key: string, text: string, label: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 1600);
    toast.info('Disalin ke Clipboard', label);
  };

  const handleLoadAiCampConcept = () => {
    const resolvedTerminal = resolveReferralText(
      concept.previewOverrides.terminal,
      activeReferral
    );
    window.dispatchEvent(
      new CustomEvent('motionforge-load-preset', {
        detail: {
          preset: 'ai-camp-dbs',
          top: concept.previewOverrides.top,
          main: concept.previewOverrides.main,
          accent: concept.previewOverrides.accent,
          terminal: resolvedTerminal,
          handle: '@dbsfoundationid · @dicoding',
          chapterScripts: concept.previewOverrides.chapterScripts,
        },
      })
    );
    toast.success(
      'Preset AI Camp Dimuat',
      'Konsep utama AI Camp (Umum, SMK & Mahasiswa 20 SKS) siap di Previewer 9:16.'
    );
  };

  const handleExportSvg = () => {
    const filename = `karakter-presenter-${selectedExpression}-transparan.png`;
    const a = document.createElement('a');
    a.href = `/assets/mascot-${selectedExpression}.png`;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success('Unduh Karakter Berhasil', `File ${filename} berhasil diunduh.`);
  };

  const handleExportPng = () => {
    setIsExportingPng(true);
    const filename = `karakter-presenter-${selectedExpression}-1080p.png`;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#091322';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, 1080, 1080);
        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        toast.success(
          'Ekspor PNG HD Berhasil',
          `File ${filename} (1080×1080) berhasil diunduh.`
        );
      } else {
        toast.error(
          'Gagal Ekspor PNG',
          'Kanvas browser tidak mendukung rendering gambar.'
        );
      }
      setIsExportingPng(false);
    };
    img.onerror = () => {
      setIsExportingPng(false);
      toast.error(
        'Gagal Ekspor PNG',
        'Terjadi kesalahan saat merender gambar PNG karakter.'
      );
    };
    img.src = `/assets/mascot-${selectedExpression}.png`;
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
            Ide Konten Utama 9:16 &amp; Aset Presenter · MotionForge Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 text-balance">
            Promosi AI Camp × DBS Foundation &amp; Ekspor Karakter
          </h1>
        </div>

        <button
          type="button"
          onClick={() =>
            characterExportSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#101B2E] border border-white/15 hover:border-sky-400/50 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-amber-400" />
          Ke Ekspor Karakter
        </button>
      </div>

      {/* Bagian 1: Satu Ide Utama Promosi AI Camp (Umum, Pemula & Mahasiswa Konversi hingga 20 SKS) */}
      <section className="bg-[#101B2E] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-white/10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-400" />
              Satu Konsep Utama: AI Camp powered by DBS Foundation
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Dibuka dengan realitas industri saat ini yang sedang gencar mencari talenta{' '}
              <strong className="text-sky-300 font-semibold">AI Engineer</strong> &amp;{' '}
              <strong className="text-emerald-300 font-semibold">Data Science</strong>, lalu menonjolkan program{' '}
              <strong className="text-amber-300 font-semibold">100% gratis</strong> untuk{' '}
              <strong className="text-slate-100 font-semibold">Umum &amp; Pemula</strong>,{' '}
              <strong className="text-amber-200 font-semibold">Murid SMK (konversi PKL)</strong>, serta{' '}
              <strong className="text-slate-100 font-semibold">Mahasiswa (konversi hingga 20 SKS)</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono tabular-nums text-slate-400 pt-1">
              <span>{concept.audienceLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{concept.duration}</span>
              <span aria-hidden="true">·</span>
              <span>Umum/Univ: 20 Nov 2026 – 31 Jan 2027</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300">SMK Intensif tutup 31 Des 2026</span>
            </div>
          </div>

          {/* Kustomisasi Link Referral Anda */}
          <div className="w-full lg:w-[390px] bg-[#09111E] border border-white/10 rounded-xl p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-amber-400" />
                Link Referral Promosi Anda
              </span>
              <button
                type="button"
                onClick={() => {
                  setReferralLink(DEFAULT_AI_CAMP_REFERRAL_LINK);
                  toast.info(
                    'Link Direset',
                    `Menggunakan link standar ${DEFAULT_AI_CAMP_REFERRAL_LINK}.`
                  );
                }}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Default
              </button>
            </div>
            <input
              type="text"
              value={referralLink}
              onChange={(e) => setReferralLink(e.target.value)}
              placeholder="Tempel link referral Anda (mis. go.dbs.com/dbsfaicamp)"
              className="w-full px-3 py-2 rounded-lg bg-[#060C15] border border-white/15 font-mono text-xs text-sky-300 focus:outline-none focus:border-sky-400"
            />
            <p className="text-[11px] text-slate-400">
              Otomatis tersimpan &amp; mengisi naskah MiniMax, caption, dan CTA animasi 9:16.
            </p>
          </div>
        </div>

        {/* Kartu Ide Tunggal Terpadu */}
        <div className="bg-[#09111E] border border-white/10 rounded-xl p-6 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="font-semibold text-sky-400">
                Pembuka Konten · Kondisi Industri AI Engineer &amp; Data Science Saat Ini
              </span>
              <span className="font-mono tabular-nums text-amber-300">
                Durasi Video {concept.duration}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-50 leading-snug text-balance">
              {concept.title}
            </h3>

            <div className="bg-[#060C15] border-l-2 border-amber-400 rounded-r-lg p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-1.5">
                Hook Pembuka Video (00:00 – 00:10)
              </p>
              <p className="text-sm text-slate-100 leading-relaxed">
                &ldquo;{concept.hook}&rdquo;
              </p>
            </div>
          </div>

          {/* 3 Pilar Audiens Utama: Umum/Pemula, Murid SMK & Mahasiswa 20 SKS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-[#060C15] border border-white/10 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-sky-300">
                <Users className="w-4 h-4 shrink-0" />
                Umum &amp; Pemula (Mulai dari Nol)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {concept.umumHighlights.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="font-mono text-sky-400 mr-2">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#060C15] border border-white/10 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                <School className="w-4 h-4 shrink-0" />
                Murid SMK (Konversi PKL)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {concept.smkHighlights.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="font-mono text-amber-400 mr-2">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#060C15] border border-white/10 rounded-xl p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <GraduationCap className="w-4 h-4 shrink-0" />
                Mahasiswa (Konversi s/d 20 SKS)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {concept.mahasiswaHighlights.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="font-mono text-emerald-400 mr-2">·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Naskah MiniMax & Caption berdampingan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-200">
                  Transkrip Voice Over MiniMax (Ekspresi &amp; Tanda Baca)
                </span>
                <span className="font-mono text-sky-400 truncate max-w-[180px]">
                  {activeReferral}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-200 bg-[#060C15] border border-white/10 rounded-lg p-3.5 leading-relaxed max-h-64 overflow-y-auto">
                {resolvedScript}
              </pre>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-200">
                  Caption Promosi Media Sosial &amp; Hashtag Resmi
                </span>
                <span className="font-mono text-emerald-400">Siap Posting</span>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 bg-[#060C15] border border-white/10 rounded-lg p-3.5 leading-relaxed max-h-64 overflow-y-auto">
                {resolvedCaption}
              </pre>
            </div>
          </div>

          {/* Aksi */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    'aicamp-script',
                    resolvedScript,
                    'Transkrip MiniMax lengkap dengan link referral Anda berhasil disalin.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === 'aicamp-script' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-sky-400" />
                )}
                {copiedId === 'aicamp-script'
                  ? 'Naskah Tersalin'
                  : 'Salin Naskah MiniMax'}
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    'aicamp-caption',
                    resolvedCaption,
                    'Caption media sosial & hashtag resmi berhasil disalin.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === 'aicamp-caption' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                )}
                {copiedId === 'aicamp-caption'
                  ? 'Caption Tersalin'
                  : 'Salin Caption'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleLoadAiCampConcept}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 hover:bg-amber-300 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Film className="w-4 h-4" />
              Muat ke Previewer 9:16
            </button>
          </div>
        </div>
      </section>

      {/* Bagian 1.5: Template Penutup Konten Saya (Gaya Animasi #2 — Save & Follow) */}
      <section className="bg-[#101B2E] border border-amber-400/25 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-400" />
              Template Penutup Konten Saya (Gaya Animasi #2)
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Standar penutup <strong className="text-amber-300">Save Video + Cek Caption + Follow {outroTemplate.handle}</strong> yang aktif di Animasi #2 &amp; #3 serta siap dipakai ulang untuk video berikutnya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                copyText(
                  'outro-vo',
                  `${outroTemplate.voScript}\n\nCaption CTA:\n${outroTemplate.saveTitle} — ${outroTemplate.saveSubtitle}. Follow ${outroTemplate.handle}!`,
                  'Naskah VO & CTA Caption penutup berhasil disalin.'
                );
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedId === 'outro-vo' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-sky-400" />
              )}
              {copiedId === 'outro-vo' ? 'Tersalin' : 'Salin VO & CTA'}
            </button>
            <button
              type="button"
              onClick={() => {
                const reset = resetOutroTemplate();
                setOutroTemplate(reset);
                toast.info(
                  'Template Penutup Direset',
                  'Menggunakan standar penutup Save & Follow @waveno.ai.'
                );
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 hover:border-amber-400/50 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Standar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Handle Follow</span>
            <input
              type="text"
              value={outroTemplate.handle}
              onChange={(e) => updateOutroTemplate({ handle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-amber-300 focus:outline-none focus:border-amber-400"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Judul Atas</span>
            <input
              type="text"
              value={outroTemplate.eyebrow}
              onChange={(e) => updateOutroTemplate({ eyebrow: e.target.value })}
              placeholder={DEFAULT_OUTRO_TEMPLATE.eyebrow}
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Headline Kuning</span>
            <input
              type="text"
              value={outroTemplate.headline}
              onChange={(e) =>
                updateOutroTemplate({ headline: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-amber-300 font-semibold focus:outline-none focus:border-sky-400"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Judul Save</span>
            <input
              type="text"
              value={outroTemplate.saveTitle}
              onChange={(e) =>
                updateOutroTemplate({ saveTitle: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Subjudul Save</span>
            <input
              type="text"
              value={outroTemplate.saveSubtitle}
              onChange={(e) =>
                updateOutroTemplate({ saveSubtitle: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-100 focus:outline-none focus:border-sky-400"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="text-slate-400 font-medium">Strip Tag Bawah</span>
            <input
              type="text"
              value={outroTemplate.tagStrip}
              onChange={(e) =>
                updateOutroTemplate({ tagStrip: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 font-mono text-sky-300 focus:outline-none focus:border-sky-400"
            />
          </label>
        </div>

        <label className="block space-y-1.5 text-xs">
          <span className="text-slate-400 font-medium">
            Naskah Voice Over Penutup Standar
          </span>
          <textarea
            rows={2}
            value={outroTemplate.voScript}
            onChange={(e) => updateOutroTemplate({ voScript: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-[#09111E] border border-white/15 text-slate-200 focus:outline-none focus:border-sky-400"
          />
        </label>
      </section>

      {/* Bagian 2: Ekspor Gambar Karakter / Icon */}
      <section
        ref={characterExportSectionRef}
        className="bg-[#101B2E] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              Studio Ekspor Karakter &amp; Icon Presenter
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Unduh gambar karakter Chibi Almamater Biru untuk avatar profil, thumbnail YouTube, atau aset video reels.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportSvg}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#09111E] border border-white/15 hover:border-sky-400/50 text-xs font-semibold text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 text-sky-400" />
              Unduh PNG Transparan
            </button>
            <button
              type="button"
              onClick={handleExportPng}
              disabled={isExportingPng}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              {isExportingPng ? 'Memproses...' : 'Unduh PNG HD (1080px)'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Pratinjau Karakter */}
          <div
            ref={containerRef}
            className="lg:col-span-5 flex flex-col items-center justify-center bg-[#09111E] border border-white/15 rounded-2xl p-8 shadow-2xl aspect-square max-w-[380px] mx-auto w-full"
          >
            <MascotCube expression={selectedExpression} size={300} beatPulse={0.08} />
          </div>

          {/* Pemilih Ekspresi */}
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Pilih Ekspresi Karakter untuk Diunduh
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {EXPRESSIONS.map((exp) => {
                const active = selectedExpression === exp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedExpression(exp.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-sky-500/15 border-sky-400 text-sky-300 font-bold shadow-lg'
                        : 'bg-[#09111E] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-semibold">{exp.label}</div>
                    <div className="text-[11px] font-mono text-slate-400 mt-0.5 capitalize">
                      {exp.id}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400 pt-2">
              * Gambar diekspor dengan latar belakang transparan (PNG) atau latar belakang solid profesional (PNG HD 1080×1080).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
