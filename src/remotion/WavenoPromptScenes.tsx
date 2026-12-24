import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/* ------------------------------------------------------------------
 * Adegan Khusus Animasi Video #2: Waveno.ai — Prompt 4 Pilar (9:16)
 * Area aman visual: padding top 140px, bottom 500px (ruang Maskot Waveno)
 * ------------------------------------------------------------------ */

/* ---------- BABAK 01: LAYAR KODE HIJAU MENGALIR + NOLEH KE KAMERA ---------- */
export const WavenoSceneHook: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const panelIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.75 },
  });

  const turnPhase = interpolate(sec, [2.5, 3.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const codeStreams = [
    'const ai = generateAuth(schema);',
    'async function verifyToken(req) {',
    '  const user = await db.find(req.id);',
    '  if (!user) throw new Error("401");',
    '  return signJWT(user.payload);',
    '}',
    'export const checkout = async (cart) => {',
    '  const total = cart.reduce((a,b)=>a+b);',
    '  await stripe.charges.create({total});',
    '};',
    'const validateEmail = (v) => /^[^\\s@]+@/.test(v);',
    'useEffect(() => { syncState(stream); }, []);',
  ];

  const scrollOffset = (frame * 5.2) % (codeStreams.length * 42);

  return (
    <AbsoluteFill
      style={{
        padding: '140px 60px 500px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Headline Dinamis */}
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <div
          style={{
            fontSize: 40,
            fontWeight: 800,
            color: '#E2E8F0',
            lineHeight: 1.15,
          }}
        >
          {turnPhase < 0.5 ? 'AI BIKIN KODE' : 'TAPI JUJUR NIH...'}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: turnPhase < 0.5 ? '#4ADE80' : '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          {turnPhase < 0.5 ? 'HITUNGAN DETIK' : 'PAHAM ATAU COPY-PASTE?'}
        </div>
      </div>

      {/* Layar Penuh Kode Hijau Mengalir Cepat */}
      <div
        style={{
          width: '100%',
          height: 520,
          borderRadius: 26,
          backgroundColor: '#050D12',
          border: `2px solid ${
            turnPhase > 0.5 ? 'rgba(250, 204, 21, 0.55)' : 'rgba(34, 197, 94, 0.55)'
          }`,
          boxShadow:
            '0 24px 70px rgba(0, 0, 0, 0.6), inset 0 0 40px rgba(34, 197, 94, 0.12)',
          overflow: 'hidden',
          position: 'relative',
          transform: `scale(${interpolate(panelIn, [0, 1], [0.9, 1])})`,
        }}
      >
        {/* Header Terminal */}
        <div
          style={{
            height: 54,
            backgroundColor: '#0A1922',
            borderBottom: '1px solid rgba(34, 197, 94, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            color: '#4ADE80',
          }}
        >
          <span>waveno-ai-stream.ts</span>
          <span>{Math.min(999, Math.round(sec * 180))} lines/s</span>
        </div>

        {/* Aliran Baris Kode Hijau */}
        <div
          style={{
            padding: '20px 28px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 24,
            lineHeight: 1.75,
            color: '#4ADE80',
            transform: `translateY(-${scrollOffset}px)`,
            textShadow: '0 0 12px rgba(74, 222, 128, 0.35)',
          }}
        >
          {[...codeStreams, ...codeStreams, ...codeStreams].map((line, i) => (
            <div
              key={`${i}-${line}`}
              style={{
                whiteSpace: 'nowrap',
                opacity: i % 3 === 0 ? 1 : 0.78,
              }}
            >
              <span style={{ color: '#166534', marginRight: 16 }}>
                {String((i % 99) + 1).padStart(2, '0')}
              </span>
              {line}
            </div>
          ))}
        </div>

        {/* Overlay Fading Bawah */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 110,
            background: 'linear-gradient(180deg, transparent 0%, #050D12 90%)',
          }}
        />

        {/* Lencana Transisi Tatapan Kamera */}
        {turnPhase > 0.25 && (
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: 28,
              right: 28,
              padding: '16px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '1.5px solid rgba(250, 204, 21, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: turnPhase,
              transform: `translateY(${interpolate(turnPhase, [0, 1], [16, 0])}px)`,
            }}
          >
            <span style={{ fontSize: 25, fontWeight: 800, color: '#FACC15' }}>
              PAHAM LOGIKANYA NGGAK?
            </span>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 20,
                color: '#94A3B8',
              }}
            >
              OR COPY-PASTE?
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 02: PASTE KE LAPTOP -> ERROR MERAH & GLITCH ---------- */
export const WavenoSceneBugGlitch: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const isGlitching = sec >= 1.6;
  const glitchTick = Math.sin(frame * 1.9) * Math.cos(frame * 0.7);
  const shakeX = isGlitching ? glitchTick * 12 : 0;
  const shakeY = isGlitching ? Math.sin(frame * 2.3) * 6 : 0;

  const pasteProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const errorPop = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: { damping: 11, stiffness: 260, mass: 0.6 },
  });

  const sparks = [
    { x: -340, y: -180, angle: -25, color: '#F43F5E' },
    { x: 350, y: -160, angle: 30, color: '#FACC15' },
    { x: -360, y: 120, angle: 18, color: '#FB7185' },
    { x: 340, y: 140, angle: -22, color: '#F43F5E' },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 60px 500px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: isGlitching ? '#FB7185' : '#38BDF8',
          }}
        >
          {isGlitching ? 'KETEMU SATU BUG AJA...' : 'KELIHATAN CEPAT DI AWAL'}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: isGlitching ? '#F43F5E' : '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `translate(${shakeX * 0.4}px, 0) scale(${1 + beatPulse * 0.04})`,
          }}
        >
          {isGlitching ? 'LANGSUNG BERANTAKAN!' : 'TEMPEL KODE KE LAPTOP'}
        </div>
      </div>

      {/* Laptop Mockup + Percikan Glitch */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {/* Percikan Listrik & Glitch Merah */}
        {isGlitching &&
          sparks.map((s, idx) => (
            <svg
              key={idx}
              width="76"
              height="76"
              viewBox="0 0 64 64"
              style={{
                position: 'absolute',
                left: `calc(50% + ${s.x}px)`,
                top: `calc(50% + ${s.y}px)`,
                transform: `translate(-50%, -50%) rotate(${s.angle + Math.sin(frame * 0.4 + idx) * 14}deg) scale(${0.8 + beatPulse * 0.35})`,
                zIndex: 10,
              }}
            >
              <path
                d="M36 4 L14 34 L30 34 L24 60 L50 26 L33 26 Z"
                fill={s.color}
              />
            </svg>
          ))}

        {/* Layar Laptop */}
        <div
          style={{
            width: '100%',
            height: 450,
            borderRadius: '26px 26px 10px 10px',
            backgroundColor: isGlitching ? '#1C0B13' : '#0B1220',
            border: `3px solid ${isGlitching ? '#F43F5E' : '#38BDF8'}`,
            boxShadow: isGlitching
              ? '0 24px 70px rgba(244, 63, 94, 0.35)'
              : '0 24px 60px rgba(15, 23, 42, 0.5)',
            padding: 28,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Chip Paste / Glitch Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 22,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 22,
            }}
          >
            <span
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                backgroundColor: isGlitching
                  ? 'rgba(244, 63, 94, 0.2)'
                  : 'rgba(56, 189, 248, 0.16)',
                color: isGlitching ? '#FDA4AF' : '#38BDF8',
                fontWeight: 700,
              }}
            >
              {isGlitching ? 'CRITICAL ERROR' : 'CTRL + V · PASTE'}
            </span>
            <span style={{ color: '#94A3B8' }}>app.js</span>
          </div>

          {/* Blok Kode di Laptop */}
          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 24,
              lineHeight: 1.7,
              color: isGlitching ? '#FCA5A5' : '#A7F3D0',
              opacity: pasteProgress,
              transform: `translateY(${interpolate(pasteProgress, [0, 1], [-24, 0])}px)`,
            }}
          >
            <div>const data = parseOrder(input);</div>
            <div>renderTotal(data.items.length);</div>
            <div style={{ color: isGlitching ? '#F43F5E' : '#64748B' }}>
              // Error: Cannot read &apos;items&apos; of undefined
            </div>
          </div>

          {/* Garis Glitch Horizontal */}
          {isGlitching && (
            <>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${32 + ((frame * 13) % 55)}%`,
                  height: 8,
                  backgroundColor: 'rgba(244, 63, 94, 0.55)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${58 + ((frame * 7) % 30)}%`,
                  height: 5,
                  backgroundColor: 'rgba(56, 189, 248, 0.55)',
                }}
              />
            </>
          )}

          {/* Modal Peringatan Error Merah Besar */}
          {isGlitching && (
            <div
              style={{
                position: 'absolute',
                left: 34,
                right: 34,
                bottom: 30,
                backgroundColor: '#2A0A14',
                border: '2.5px solid #F43F5E',
                borderRadius: 18,
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                transform: `scale(${errorPop})`,
                boxShadow: '0 18px 40px rgba(225, 29, 72, 0.4)',
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  backgroundColor: '#F43F5E',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 40,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                !
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#FECDD3' }}>
                  APP CRASH · 1 BUG
                </div>
                <div style={{ fontSize: 21, color: '#FDA4AF', marginTop: 2 }}>
                  Nggak paham alur = buntu saat debug
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Alas Keyboard Laptop */}
        <div
          style={{
            width: '106%',
            height: 28,
            borderRadius: '0 0 20px 20px',
            backgroundColor: '#334155',
            borderTop: '2px solid #475569',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 03: HAPUS PROMPT PENDEK & KODE BERANTAKAN ---------- */
export const WavenoSceneErasePrompt: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const fullPrompt = 'Buatin kode cek email pakai JavaScript.';
  const eraseProgress = interpolate(sec, [5.0, 7.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visibleChars = Math.max(
    0,
    Math.round(fullPrompt.length * (1 - eraseProgress))
  );
  const shownPrompt = fullPrompt.slice(0, visibleChars);
  const isErasing = sec >= 4.8;

  return (
    <AbsoluteFill
      style={{
        padding: '140px 60px 500px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: '#FB7185' }}>
          CONTOH PROMPT TERLALU PENDEK
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.1,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.03})`,
          }}
        >
          {isErasing ? 'HAPUS PROMPT MENTAH!' : 'HASILNYA SERING MENTAH'}
        </div>
      </div>

      {/* Kotak Input Prompt Pendek */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#0B1220',
          border: `2px solid ${isErasing ? '#F43F5E' : 'rgba(250, 204, 21, 0.5)'}`,
          borderRadius: 22,
          padding: '24px 28px',
          marginBottom: 24,
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            color: isErasing ? '#FB7185' : '#94A3B8',
          }}
        >
          <span>PROMPT LAMA</span>
          <span>{isErasing ? '⌫ MENGHAPUS...' : 'TERLALU SINGKAT'}</span>
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: '#F8FAFC',
            minHeight: 84,
            lineHeight: 1.4,
            textDecoration: eraseProgress > 0.15 ? 'line-through' : 'none',
            opacity: 1 - eraseProgress * 0.65,
          }}
        >
          &ldquo;{shownPrompt}&rdquo;
          <span
            style={{
              display: 'inline-block',
              width: 4,
              height: 30,
              backgroundColor: isErasing ? '#F43F5E' : '#FACC15',
              marginLeft: 6,
              verticalAlign: 'middle',
              opacity: frame % 24 < 14 ? 1 : 0,
            }}
          />
        </div>
      </div>

      {/* Kode Berantakan di Layar yang Dihapus */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#130D18',
          border: '2px dashed rgba(244, 63, 94, 0.45)',
          borderRadius: 22,
          padding: '26px 28px',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 23,
          lineHeight: 1.65,
          color: '#FCA5A5',
          position: 'relative',
          overflow: 'hidden',
          opacity: 1 - eraseProgress * 0.78,
          transform: `scale(${1 - eraseProgress * 0.04})`,
        }}
      >
        <div style={{ color: '#F43F5E', fontWeight: 700, marginBottom: 8 }}>
          // Output kode mentah &amp; berantakan:
        </div>
        <div>function cek(e)&#123;</div>
        <div style={{ paddingLeft: 20 }}>
          if(e==&quot;&quot;)return true; // BUG!
        </div>
        <div style={{ paddingLeft: 20 }}>
          return e.indexOf(&quot;@&quot;)!=-1
        </div>
        <div>&#125; // tanpa trim, tanpa pesan error!</div>

        {/* Efek Sapuan Penghapus */}
        {isErasing && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${eraseProgress * 100 - 12}%`,
              width: 24,
              background:
                'linear-gradient(90deg, transparent, rgba(244,63,94,0.85), transparent)',
              boxShadow: '0 0 30px #F43F5E',
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 04: 4 KARTU BERCAHAYA KE LAYAR HOLOGRAM ---------- */
export const WavenoSceneFourPillars: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Disinkronkan tepat ke jeda suara:
  // 3.6s (Pertama: Peran), 7.1s (Kedua: Konteks), 10.4s (Ketiga: Batasan), 14.7s (Keempat: Format)
  const pillars = [
    {
      num: '01',
      title: 'PERAN',
      quote: '“Jadi Senior Developer.”',
      color: '#38BDF8',
      appearSec: 3.6,
    },
    {
      num: '02',
      title: 'KONTEKS',
      quote: '“Buat form daftar toko online.”',
      color: '#22C55E',
      appearSec: 7.1,
    },
    {
      num: '03',
      title: 'BATASAN',
      quote: '“Tanpa library luar & tangani input kosong.”',
      color: '#FACC15',
      appearSec: 10.4,
    },
    {
      num: '04',
      title: 'FORMAT',
      quote: '“Kasih kode rapi + penjelasan alurnya.”',
      color: '#A78BFA',
      appearSec: 14.7,
    },
  ];

  const sec = frame / fps;

  return (
    <AbsoluteFill
      style={{
        padding: '135px 54px 495px 54px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: '0.04em',
          }}
        >
          BIAR AI JADI CO-PILOT-MU
        </div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 4,
            transform: `scale(${1 + beatPulse * 0.03})`,
          }}
        >
          RUMUS PROMPT 4 PILAR
        </div>
      </div>

      {/* Layar Hologram */}
      <div
        style={{
          width: '100%',
          borderRadius: 28,
          backgroundColor: 'rgba(6, 18, 36, 0.88)',
          border: '2px solid rgba(56, 189, 248, 0.55)',
          boxShadow:
            '0 0 60px rgba(56, 189, 248, 0.2), inset 0 0 40px rgba(56, 189, 248, 0.1)',
          padding: '24px 22px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Garis Scanline Hologram */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(180deg, rgba(56,189,248,0.04) 0px, rgba(56,189,248,0.04) 2px, transparent 2px, transparent 8px)',
            pointerEvents: 'none',
            borderRadius: 26,
          }}
        />

        {pillars.map((p, idx) => {
          const delayFrames = Math.round(p.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 230, mass: 0.65 },
          });
          const isVisible = frame >= delayFrames;
          const nextAppear =
            idx < pillars.length - 1 ? pillars[idx + 1].appearSec : 999;
          const isCurrent = sec >= p.appearSec && sec < nextAppear;

          return (
            <div
              key={p.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '18px 22px',
                borderRadius: 20,
                backgroundColor: isCurrent
                  ? 'rgba(15, 23, 42, 0.96)'
                  : 'rgba(11, 18, 32, 0.8)',
                border: `2px solid ${
                  isVisible ? p.color : 'rgba(148, 163, 184, 0.14)'
                }`,
                boxShadow: isCurrent
                  ? `0 0 32px ${p.color}44`
                  : isVisible
                    ? `0 0 14px ${p.color}22`
                    : 'none',
                opacity: isVisible ? pop : 0.14,
                transform: `translateX(${
                  isVisible ? interpolate(pop, [0, 1], [-48, 0]) : -20
                }px) scale(${isCurrent ? 1.02 + beatPulse * 0.015 : 1})`,
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 18,
                  backgroundColor: `${p.color}22`,
                  border: `2px solid ${p.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 30,
                  fontWeight: 800,
                  color: p.color,
                  flexShrink: 0,
                }}
              >
                {p.num}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: p.color,
                    letterSpacing: '0.03em',
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#F8FAFC',
                    lineHeight: 1.32,
                    marginTop: 4,
                  }}
                >
                  {p.quote}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK 05: BLOK KODE HIJAU TERSAMBUNG RAPI ---------- */
export const WavenoSceneVerifiedCode: React.FC<{ beatPulse: number }> = ({
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const blocks = [
    {
      step: '01 · GUARD INPUT KOSONG',
      code: 'if (!email.trim()) return "Email wajib diisi";',
      appearSec: 0.5,
    },
    {
      step: '02 · VALIDASI REGEX AMAN',
      code: 'const valid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);',
      appearSec: 1.9,
    },
    {
      step: '03 · PAHAM LOGIKA TIAP BARIS',
      code: 'return { ok: valid, reason: "Siap daftar toko" };',
      appearSec: 3.3,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        padding: '140px 60px 500px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 34 }}>
        <div style={{ fontSize: 38, fontWeight: 700, color: '#4ADE80' }}>
          HASILNYA? LEBIH AMAN DARI ERROR
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.035})`,
          }}
        >
          PAHAM SEBELUM DITEMPEL
        </div>
      </div>

      {/* Blok Kode Hijau Tersambung Rapi */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {blocks.map((b, idx) => {
          const delayFrames = Math.round(b.appearSec * fps);
          const pop = spring({
            frame: Math.max(0, frame - delayFrames),
            fps,
            config: { damping: 13, stiffness: 220, mass: 0.7 },
          });
          const isReady = frame >= delayFrames;

          return (
            <React.Fragment key={b.step}>
              <div
                style={{
                  width: '100%',
                  backgroundColor: '#061A14',
                  border: '2px solid rgba(74, 222, 128, 0.7)',
                  borderRadius: 22,
                  padding: '22px 26px',
                  boxShadow: '0 14px 36px rgba(34, 197, 94, 0.16)',
                  opacity: isReady ? pop : 0.15,
                  transform: `translateY(${
                    isReady ? interpolate(pop, [0, 1], [24, 0]) : 16
                  }px)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 21,
                      fontWeight: 800,
                      color: '#4ADE80',
                    }}
                  >
                    {b.step}
                  </span>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: 999,
                      backgroundColor: 'rgba(34, 197, 94, 0.22)',
                      color: '#86EFAC',
                      fontSize: 19,
                      fontWeight: 800,
                    }}
                  >
                    ✓ VALID
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 22,
                    color: '#ECFDF5',
                    lineHeight: 1.45,
                  }}
                >
                  {b.code}
                </div>
              </div>

              {idx < blocks.length - 1 && (
                <div
                  style={{
                    width: 6,
                    height: 26,
                    background:
                      'linear-gradient(180deg, #4ADE80 0%, #22C55E 100%)',
                    boxShadow: '0 0 14px #22C55E',
                    opacity: isReady ? 1 : 0.2,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- BABAK PENUTUP TEMPLATE: TOMBOL SAVE, CAPTION & FOLLOW ---------- */
export const WavenoSceneSaveCta: React.FC<{
  handle?: string;
  eyebrow?: string;
  headline?: string;
  saveTitle?: string;
  saveSubtitle?: string;
  tagStrip?: string;
  variant?: 'waveno' | 'aicamp';
  saveDelaySec?: number;
  ctaDelaySec?: number;
  beatPulse: number;
}> = ({
  handle,
  eyebrow,
  headline,
  saveTitle,
  saveSubtitle,
  tagStrip,
  variant = 'waveno',
  saveDelaySec = 0,
  ctaDelaySec = 1.4,
  beatPulse,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  const saveIn = spring({
    frame: Math.max(0, frame - Math.round(saveDelaySec * fps)),
    fps,
    config: { damping: 12, stiffness: 230, mass: 0.65 },
  });
  const isSaveReady = frame >= Math.round(saveDelaySec * fps);

  const btnIn = spring({
    frame: Math.max(0, frame - Math.round(ctaDelaySec * fps)),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.65 },
  });
  const isBtnReady = frame >= Math.round(ctaDelaySec * fps);

  const pointerBounce = Math.sin(frame * 0.25) * 10;
  const isAiCampVariant = variant === 'aicamp';
  const displayHandle = handle?.trim() || '@waveno.ai';
  const displayEyebrow =
    eyebrow?.trim() ||
    (isAiCampVariant
      ? 'LINK PENDAFTARAN GRATIS'
      : 'TEMPLATE PROMPT SIAP PAKAI');
  const displayHeadline = headline?.trim() || 'ADA DI CAPTION!';
  const displaySaveTitle = saveTitle?.trim() || 'SAVE VIDEO INI';
  const displaySaveSubtitle =
    saveSubtitle?.trim() ||
    (isAiCampVariant
      ? 'Biar nggak lupa jadwal & link-nya'
      : 'Salin template 4 pilar di caption');
  const displayTagStrip =
    tagStrip?.trim() ||
    (isAiCampVariant
      ? `AI Camp Gratis · ${displayHandle}`
      : 'Peran · Konteks · Batasan · Format');

  return (
    <AbsoluteFill
      style={{
        padding: isAiCampVariant
          ? '155px 54px 400px 54px'
          : '140px 60px 500px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div style={{ marginBottom: 30, opacity: cardIn }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: isAiCampVariant ? '#FCA5A5' : '#38BDF8',
          }}
        >
          {displayEyebrow}
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: '#FACC15',
            lineHeight: 1.08,
            marginTop: 6,
            transform: `scale(${1 + beatPulse * 0.04})`,
          }}
        >
          {displayHeadline}
        </div>
      </div>

      {/* Kartu Tombol Save + Caption */}
      <div
        style={{
          width: '100%',
          backgroundColor: isAiCampVariant
            ? 'rgba(18, 9, 13, 0.94)'
            : '#0B1220',
          border: isAiCampVariant
            ? '2.5px solid rgba(239, 68, 68, 0.65)'
            : '2px solid rgba(56, 189, 248, 0.5)',
          borderRadius: 28,
          padding: '34px 30px',
          boxShadow: isAiCampVariant
            ? '0 24px 60px rgba(220, 38, 38, 0.25)'
            : '0 24px 60px rgba(0, 0, 0, 0.5)',
          transform: `scale(${interpolate(cardIn, [0, 1], [0.9, 1])})`,
          marginBottom: 28,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            marginBottom: 24,
            opacity: saveDelaySec > 0 ? (isSaveReady ? saveIn : 0.22) : 1,
            transform:
              saveDelaySec > 0
                ? `scale(${isSaveReady ? interpolate(saveIn, [0, 1], [0.9, 1]) : 0.95})`
                : undefined,
          }}
        >
          {/* Ikon Bookmark Save */}
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 22,
              backgroundColor: 'rgba(250, 204, 21, 0.16)',
              border: '2px solid #FACC15',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${1 + beatPulse * 0.08})`,
              flexShrink: 0,
            }}
          >
            <svg width="42" height="42" viewBox="0 0 24 24" fill="#FACC15">
              <path d="M6 3a2 2 0 0 0-2 2v16l8-4 8 4V5a2 2 0 0 0-2-2H6z" />
            </svg>
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 34, fontWeight: 800, color: '#F8FAFC' }}>
              {displaySaveTitle}
            </div>
            <div style={{ fontSize: 23, color: '#CBD5E1', marginTop: 2 }}>
              {displaySaveSubtitle}
            </div>
          </div>
        </div>

        {/* Tombol Follow dengan Panah Penunjuk */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: '#FACC15',
            color: '#091322',
            padding: '22px 44px',
            borderRadius: 20,
            fontSize: 34,
            fontWeight: 800,
            opacity: isBtnReady ? btnIn : 0.18,
            transform: `scale(${(isBtnReady ? btnIn : 0.92) * (1 + beatPulse * 0.05)})`,
            boxShadow: '0 16px 40px rgba(250, 204, 21, 0.38)',
          }}
        >
          <span>Follow {displayHandle}</span>
          <span
            style={{
              display: 'inline-block',
              transform: `translateX(${pointerBounce}px)`,
            }}
          >
            ←
          </span>
        </div>
      </div>

      {/* Tag Caption Strip */}
      <div
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 22,
          color: isAiCampVariant ? '#FCA5A5' : '#38BDF8',
          backgroundColor: isAiCampVariant
            ? 'rgba(239, 68, 68, 0.14)'
            : 'rgba(56, 189, 248, 0.1)',
          border: isAiCampVariant
            ? '1px solid rgba(239, 68, 68, 0.4)'
            : '1px solid rgba(56, 189, 248, 0.35)',
          borderRadius: 14,
          padding: '12px 24px',
          maxWidth: '100%',
          overflowWrap: 'anywhere',
        }}
      >
        {displayTagStrip}
      </div>
    </AbsoluteFill>
  );
};
