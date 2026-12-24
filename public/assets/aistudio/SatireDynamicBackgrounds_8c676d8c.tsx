import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';

/* -------------------------------------------------------------------------- */
/* 1. DYNAMIC OFFICE & SKYLINE (CH01)                                         */
/* -------------------------------------------------------------------------- */
export const BgOfficeDynamic: React.FC<{
  sec: number;
  shot: number;
}> = ({ sec, shot }) => {
  const cloudX1 = ((sec * 26) % 1320) - 240;
  const cloudX2 = ((sec * 18 + 520) % 1360) - 260;
  const isOutdoor = shot === 2;

  if (isOutdoor) {
    // Sunny sky transition as hero rushes out to become parking attendant
    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #38BDF8 0%, #93C5FD 34%, #E0F2FE 56%, #86A789 56%, #4E7A56 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Warm Sun + Rotating Rays */}
        <div
          style={{
            position: 'absolute',
            top: 90,
            right: 95,
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FEF08A 0%, #FACC15 62%, rgba(250,204,21,0) 100%)',
            boxShadow: '0 0 80px rgba(250, 204, 21, 0.7)',
          }}
        />
        {/* Drifting Clouds */}
        {[cloudX1, cloudX2].map((cx, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: i === 0 ? 150 : 270,
              left: cx,
              width: i === 0 ? 230 : 180,
              height: 58,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.88)',
              boxShadow: '0 10px 24px rgba(15,23,42,0.08)',
            }}
          />
        ))}
        {/* Parallax City Skyline */}
        <div
          style={{
            position: 'absolute',
            bottom: 840,
            left: -((sec * 22) % 180),
            display: 'flex',
            alignItems: 'flex-end',
            gap: 14,
            opacity: 0.45,
          }}
        >
          {[120, 210, 150, 260, 175, 195, 240, 130, 220, 160].map((h, i) => (
            <div
              key={i}
              style={{
                width: 118,
                height: h,
                backgroundColor: i % 2 === 0 ? '#64748B' : '#475569',
                borderRadius: '10px 10px 0 0',
              }}
            />
          ))}
        </div>
        {/* Road curb strip */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 360,
            background: 'linear-gradient(180deg, #475569 0%, #334155 100%)',
            borderTop: '20px solid #CBD5E1',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 110,
              left: -((sec * 160) % 240),
              display: 'flex',
              gap: 90,
            }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 150,
                  height: 18,
                  backgroundColor: '#FDE047',
                  borderRadius: 6,
                  opacity: 0.85,
                }}
              />
            ))}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Dynamic Modern Office Interior
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #DCE7F2 0%, #EFE9E0 58%, #CABBA9 58%, #B2A08D 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Large panoramic window showing live moving sky & skyline */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          right: 60,
          left: 60,
          height: 520,
          borderRadius: 24,
          background: 'linear-gradient(180deg, #7DD3FC 0%, #E0F2FE 70%, #BAE6FD 100%)',
          border: '14px solid #CBD5E1',
          overflow: 'hidden',
          boxShadow: 'inset 0 12px 32px rgba(15,23,42,0.12)',
        }}
      >
        {/* Drifting clouds inside window */}
        <div
          style={{
            position: 'absolute',
            top: 56,
            left: cloudX1 * 0.75,
            width: 210,
            height: 48,
            borderRadius: 99,
            backgroundColor: 'rgba(255,255,255,0.86)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: cloudX2 * 0.6,
            width: 150,
            height: 36,
            borderRadius: 99,
            backgroundColor: 'rgba(255,255,255,0.72)',
          }}
        />
        {/* Parallax city buildings outside */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: -((sec * 12) % 120),
            display: 'flex',
            alignItems: 'flex-end',
            gap: 18,
          }}
        >
          {[180, 290, 210, 340, 240, 195, 310, 260, 220].map((h, i) => (
            <div
              key={i}
              style={{
                width: 112,
                height: h,
                backgroundColor: i % 3 === 0 ? '#64748B' : '#94A3B8',
                borderRadius: '8px 8px 0 0',
                padding: 12,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                alignContent: 'flex-start',
              }}
            >
              {Array.from({ length: 8 }).map((__, w) => (
                <div
                  key={w}
                  style={{
                    width: 20,
                    height: 16,
                    borderRadius: 3,
                    backgroundColor:
                      (w + i + Math.floor(sec * 0.8)) % 3 === 0
                        ? '#FEF08A'
                        : 'rgba(255,255,255,0.45)',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        {/* Window mullions */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '33%', width: 10, backgroundColor: '#CBD5E1' }} />
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '66%', width: 10, backgroundColor: '#CBD5E1' }} />
      </div>

      {/* Live Ticking Wall Clock */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          right: 76,
          width: 96,
          height: 96,
          borderRadius: '50%',
          backgroundColor: '#FFFFFF',
          border: '7px solid #334155',
          boxShadow: '0 8px 18px rgba(15,23,42,0.18)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '50%',
            width: 5,
            height: 28,
            backgroundColor: '#0F172A',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${sec * 12 + 240}deg)`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '50%',
            width: 3,
            height: 36,
            backgroundColor: '#EF4444',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) rotate(${sec * 90}deg)`,
          }}
        />
      </div>

      {/* Floating fluttering papers when panicking */}
      {shot === 1 &&
        Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 110 + i * 165,
              top: ((sec * (140 + i * 35) + i * 220) % 1300) - 80,
              width: 48,
              height: 62,
              backgroundColor: '#FFFFFF',
              border: '3px solid #94A3B8',
              borderRadius: 6,
              transform: `rotate(${Math.sin(sec * 4 + i) * 32}deg)`,
              opacity: 0.78,
            }}
          />
        ))}

      {/* Swaying Potted Plants */}
      {[50, 960].map((px, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: 430,
            left: px,
            transformOrigin: 'bottom center',
            transform: `rotate(${Math.sin(sec * 1.8 + i) * 3.5}deg)`,
          }}
        >
          <div style={{ width: 68, height: 64, backgroundColor: '#16A34A', borderRadius: '60% 60% 35% 35%' }} />
          <div style={{ width: 54, height: 48, backgroundColor: '#C2410C', margin: '-6px auto 0', borderRadius: '6px 6px 14px 14px' }} />
        </div>
      ))}

      {/* Office floor desk zone */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 440,
          background: 'linear-gradient(180deg, #E8DDD0 0%, #CBB7A1 100%)',
          borderTop: '18px solid #A89079',
        }}
      >
        {/* Subtle floor perspective lines */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 160 * i + 40,
              width: 3,
              backgroundColor: 'rgba(15,23,42,0.06)',
              transform: `skewX(${(i - 2.5) * -12}deg)`,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. DYNAMIC PARKING LOT & TRAFFIC (CH02)                                    */
/* -------------------------------------------------------------------------- */
export const BgParkingDynamic: React.FC<{
  sec: number;
  shot: number;
}> = ({ sec, shot }) => {
  const isStorm = shot === 2;
  const car1X = ((sec * 270) % 1480) - 260;
  const car2X = 1280 - ((sec * 210 + 380) % 1540);
  const cloudX = ((sec * 24) % 1300) - 220;

  return (
    <AbsoluteFill
      style={{
        background: isStorm
          ? 'linear-gradient(180deg, #1E293B 0%, #475569 54%, #1E293B 54%, #0F172A 100%)'
          : 'linear-gradient(180deg, #60A5FA 0%, #DBEAFE 54%, #64748B 54%, #334155 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Drifting Clouds */}
      {[cloudX, cloudX + 460].map((cx, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 90 + i * 95,
            left: ((cx + 1300) % 1360) - 240,
            width: 240 - i * 40,
            height: 62,
            borderRadius: 99,
            backgroundColor: isStorm ? 'rgba(100,116,139,0.72)' : 'rgba(255,255,255,0.88)',
          }}
        />
      ))}

      {/* Distant buildings */}
      <div
        style={{
          position: 'absolute',
          bottom: 880,
          left: 0,
          right: 0,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          opacity: isStorm ? 0.5 : 0.72,
        }}
      >
        {[170, 250, 190, 290, 210, 160].map((h, i) => (
          <div
            key={i}
            style={{
              width: 155,
              height: h,
              backgroundColor: isStorm ? '#334155' : '#94A3B8',
              borderRadius: '10px 10px 0 0',
              borderTop: '8px solid rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {/* Moving Background Cars Lane */}
      <div
        style={{
          position: 'absolute',
          bottom: 775,
          left: car1X,
          width: 170,
          height: 68,
          backgroundColor: '#EF4444',
          border: '5px solid #0F172A',
          borderRadius: '26px 26px 10px 10px',
          opacity: 0.9,
        }}
      >
        <div style={{ position: 'absolute', top: -28, left: 26, width: 96, height: 34, backgroundColor: '#BAE6FD', border: '5px solid #0F172A', borderRadius: '18px 18px 0 0' }} />
        <div style={{ position: 'absolute', bottom: -14, left: 22, width: 32, height: 32, borderRadius: '50%', backgroundColor: '#0F172A' }} />
        <div style={{ position: 'absolute', bottom: -14, right: 22, width: 32, height: 32, borderRadius: '50%', backgroundColor: '#0F172A' }} />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 755,
          left: car2X,
          width: 185,
          height: 70,
          backgroundColor: '#38BDF8',
          border: '5px solid #0F172A',
          borderRadius: '26px 26px 10px 10px',
          opacity: 0.85,
        }}
      >
        <div style={{ position: 'absolute', top: -28, left: 42, width: 96, height: 34, backgroundColor: '#E0F2FE', border: '5px solid #0F172A', borderRadius: '18px 18px 0 0' }} />
        <div style={{ position: 'absolute', bottom: -14, left: 24, width: 32, height: 32, borderRadius: '50%', backgroundColor: '#0F172A' }} />
        <div style={{ position: 'absolute', bottom: -14, right: 24, width: 32, height: 32, borderRadius: '50%', backgroundColor: '#0F172A' }} />
      </div>

      {/* Amber Streetlamp Glow */}
      {[90, 960].map((lx, i) => (
        <div key={i} style={{ position: 'absolute', bottom: 480, left: lx }}>
          <div style={{ width: 16, height: 360, backgroundColor: '#1E293B', borderRadius: 6 }} />
          <div
            style={{
              position: 'absolute',
              top: -18,
              left: -18,
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: isStorm ? '#FACC15' : '#FEF08A',
              boxShadow: isStorm ? '0 0 90px 28px rgba(250,204,21,0.45)' : 'none',
            }}
          />
        </div>
      ))}

      {/* Rain overlay on storm twist */}
      {isStorm && (
        <AbsoluteFill style={{ pointerEvents: 'none', opacity: 0.58 }}>
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: (i * 42) % 1080,
                top: ((sec * 980 + i * 165) % 2100) - 120,
                width: 4,
                height: 68,
                borderRadius: 4,
                backgroundColor: '#BAE6FD',
                transform: 'rotate(11deg)',
              }}
            />
          ))}
        </AbsoluteFill>
      )}

      {/* Asphalt lane markings */}
      <div
        style={{
          position: 'absolute',
          bottom: 240,
          left: -((sec * 40) % 240),
          display: 'flex',
          gap: 100,
        }}
      >
        {Array.from({ length: 8 }).map((_, k) => (
          <div key={k} style={{ width: 140, height: 18, backgroundColor: '#FDE047', borderRadius: 4, opacity: 0.85 }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. DYNAMIC ARTISANAL CAFE (CH03)                                           */
/* -------------------------------------------------------------------------- */
export const BgCafeDynamic: React.FC<{
  sec: number;
  shot: number;
}> = ({ sec, shot }) => {
  const lampSwing = Math.sin(sec * 2.1) * 6;
  const neonBlink = shot >= 1 && Math.floor(sec * 6) % 2 === 0 ? 1 : 0.72;

  return (
    <AbsoluteFill
      style={{
        background:
          shot >= 1
            ? 'linear-gradient(180deg, #E8D5C4 0%, #D9BCA0 58%, #795548 58%, #4E342E 100%)'
            : 'linear-gradient(180deg, #FEF3C7 0%, #FDE68A 58%, #8D6E63 58%, #5D4037 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Drifting Sunbeams */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: 160 + Math.sin(sec * 0.9) * 40,
          width: 280,
          height: 1180,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.34), rgba(255,255,255,0))',
          transform: 'rotate(22deg)',
          pointerEvents: 'none',
        }}
      />

      {/* Hanging Pendant Lamps swinging softly */}
      {[170, 540, 910].map((lx, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: 0,
            left: lx - 36,
            transformOrigin: 'top center',
            transform: `rotate(${lampSwing * (i % 2 === 0 ? 1 : -0.8)}deg)`,
          }}
        >
          <div style={{ width: 4, height: 110 + (i % 2) * 32, backgroundColor: '#1E293B', margin: '0 auto' }} />
          <div
            style={{
              width: 78,
              height: 44,
              backgroundColor: '#3E2723',
              borderRadius: '44px 44px 8px 8px',
              boxShadow: '0 24px 60px rgba(251, 191, 36, 0.5)',
            }}
          />
        </div>
      ))}

      {/* Back Cafe Menu Shelves */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 60,
          right: 60,
          height: 28,
          backgroundColor: '#5D4037',
          borderRadius: 8,
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'flex-end',
          paddingBottom: 24,
        }}
      >
        {['#D97706', '#059669', '#DC2626', '#7C3AED', '#F59E0B', '#0284C7'].map((col, i) => (
          <div
            key={i}
            style={{
              width: 44,
              height: 54 + (i % 3) * 14,
              backgroundColor: col,
              borderRadius: '8px 8px 4px 4px',
              border: '3px solid #3E2723',
            }}
          />
        ))}
      </div>

      {/* Glowing Neon Sign when robot arrives */}
      {shot >= 1 && (
        <div
          style={{
            position: 'absolute',
            top: 410,
            right: 52,
            padding: '10px 22px',
            borderRadius: 14,
            backgroundColor: '#0F172A',
            border: '4px solid #38BDF8',
            color: '#38BDF8',
            fontSize: 22,
            fontWeight: 900,
            opacity: neonBlink,
            boxShadow: '0 0 28px rgba(56,189,248,0.65)',
          }}
        >
          AUTO-LATTE 24H
        </div>
      )}

      {/* Ambient Floating Coffee Steam Swirls */}
      {Array.from({ length: 5 }).map((_, i) => {
        const y = 920 - ((sec * 85 + i * 160) % 520);
        const op = interpolate(y, [400, 620, 920], [0, 0.32, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: y,
              left: 160 + i * 185 + Math.sin(sec * 2.5 + i) * 20,
              width: 42,
              height: 42,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              filter: 'blur(8px)',
              opacity: op,
            }}
          />
        );
      })}

      {/* Wooden Counter */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 365,
          background: 'linear-gradient(180deg, #A1887F 0%, #5D4037 100%)',
          borderTop: '20px solid #EFEBE9',
        }}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. DYNAMIC CRISIS -> AHA -> PROMOTION (CH04)                               */
/* -------------------------------------------------------------------------- */
export const BgCrisisDynamic: React.FC<{
  sec: number;
  beat: number;
}> = ({ sec, beat }) => {
  const flash = Math.floor(sec * 6) % 2 === 0;
  const spin = sec * 40;

  if (beat === 1) {
    // Red Alert Emergency Siren Backdrop
    return (
      <AbsoluteFill
        style={{
          background: flash
            ? 'linear-gradient(180deg, #991B1B 0%, #450A0A 58%, #1E293B 58%, #0F172A 100%)'
            : 'linear-gradient(180deg, #7F1D1D 0%, #2D0606 58%, #1E293B 58%, #0F172A 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Rotating siren light cone */}
        <div
          style={{
            position: 'absolute',
            top: -100,
            left: '50%',
            width: 900,
            height: 900,
            marginLeft: -450,
            background:
              'conic-gradient(from 0deg, rgba(250,204,21,0.22), transparent 60deg, rgba(239,68,68,0.28) 180deg, transparent 240deg)',
            transform: `rotate(${spin * 3.2}deg)`,
          }}
        />
        {/* Hazard yellow-black warning stripe across floor edge */}
        <div
          style={{
            position: 'absolute',
            bottom: 800,
            left: -((sec * 120) % 120),
            right: -120,
            height: 36,
            background:
              'repeating-linear-gradient(135deg, #FACC15 0 34px, #0F172A 34px 68px)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (beat === 2) {
    // "Aha!" Radiant Blue Sunburst Backdrop
    return (
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, #0EA5E9 0%, #0C4A6E 52%, #09111E 100%)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 1800,
            height: 1800,
            marginLeft: -900,
            marginTop: -900,
            background:
              'repeating-conic-gradient(from 0deg, rgba(250,204,21,0.12) 0deg 12deg, transparent 12deg 24deg)',
            transform: `rotate(${spin * 0.4}deg)`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (beat === 3) {
    // Promotion Celebration Park + Rising Balloons
    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #38BDF8 0%, #BAE6FD 56%, #4ADE80 56%, #15803D 100%)',
          overflow: 'hidden',
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 1700 - ((sec * (90 + i * 18) + i * 240) % 1950);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 60 + i * 128,
                top: y,
                width: 64,
                height: 78,
                borderRadius: '50% 50% 46% 46%',
                backgroundColor: ['#EF4444', '#FACC15', '#A855F7', '#F97316'][i % 4],
                border: '4px solid rgba(15,23,42,0.18)',
                opacity: 0.72,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  // Beat 0: Split Lost Chaos
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(90deg, #1E3A8A 0%, #334155 50%, #78350F 50%, #1E293B 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: 10,
          marginLeft: -5,
          backgroundColor: '#FACC15',
        }}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. DYNAMIC COMMAND CONTROL ROOM (CH05)                                     */
/* -------------------------------------------------------------------------- */
export const BgControlRoomDynamic: React.FC<{
  sec: number;
  isFixed: boolean;
}> = ({ sec, isFixed }) => {
  const scanY = (sec * 240) % 1920;

  return (
    <AbsoluteFill
      style={{
        background: isFixed
          ? 'linear-gradient(180deg, #064E3B 0%, #0F172A 62%, #070C17 100%)'
          : 'linear-gradient(180deg, #0F172A 0%, #1E293B 58%, #09111E 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Perspective Cyber Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.12) 2px, transparent 2px), linear-gradient(90deg, rgba(56,189,248,0.12) 2px, transparent 2px)',
          backgroundSize: '84px 84px',
          backgroundPosition: `0px ${sec * 30}px`,
        }}
      />

      {/* Blinking Server Racks left & right */}
      {[28, 932].map((sx, side) => (
        <div
          key={side}
          style={{
            position: 'absolute',
            top: 840,
            left: sx,
            width: 120,
            height: 760,
            backgroundColor: '#09111E',
            border: '4px solid #334155',
            borderRadius: 12,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {Array.from({ length: 12 }).map((_, r) => {
            const on = (r + side + Math.floor(sec * 5)) % 3 !== 0;
            const col = isFixed ? '#22C55E' : (r % 3 === 0 ? '#EF4444' : '#38BDF8');
            return (
              <div key={r} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 16, height: 16, borderRadius: '50%', backgroundColor: on ? col : '#1E293B' }} />
                <div style={{ flex: 1, height: 10, borderRadius: 4, backgroundColor: '#1E293B' }} />
              </div>
            );
          })}
        </div>
      ))}

      {/* Sweeping Radar Scanline */}
      <div
        style={{
          position: 'absolute',
          top: scanY,
          left: 0,
          right: 0,
          height: 8,
          background: isFixed
            ? 'linear-gradient(90deg, transparent, rgba(34,197,94,0.65), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(56,189,248,0.5), transparent)',
        }}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. DYNAMIC SPOTLIGHT STAGE & BOOKEND (CH06)                                */
/* -------------------------------------------------------------------------- */
export const BgSpotlightStageDynamic: React.FC<{
  sec: number;
  phase: number;
}> = ({ sec, phase }) => {
  const beamAngle = Math.sin(sec * 1.1) * 14;
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 34%, #1E3A8A 0%, #0F172A 56%, #050912 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Two sweeping volumetric spotlights */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: -120,
          width: 480,
          height: 1850,
          background: 'linear-gradient(180deg, rgba(56,189,248,0.22), transparent 85%)',
          transformOrigin: 'top left',
          transform: `rotate(${-24 + beamAngle}deg)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 480,
          height: 1850,
          background: 'linear-gradient(180deg, rgba(250,204,21,0.18), transparent 85%)',
          transformOrigin: 'top right',
          transform: `rotate(${24 - beamAngle}deg)`,
          pointerEvents: 'none',
        }}
      />

      {/* Twinkling star bokeh */}
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: (i * 139 + 41) % 1040,
            top: (i * 97 + 29) % 1400,
            width: 6 + (i % 3) * 4,
            height: 6 + (i % 3) * 4,
            borderRadius: '50%',
            backgroundColor: i % 2 === 0 ? '#FEF08A' : '#BAE6FD',
            opacity: 0.25 + Math.abs(Math.sin(sec * 2 + i)) * 0.65,
          }}
        />
      ))}

      {/* Rotating Human-in-the-Loop Orbital Tech Ring */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: '50%',
          marginLeft: -390,
          width: 780,
          height: 780,
          borderRadius: '50%',
          border: '3px dashed rgba(56,189,248,0.28)',
          transform: `rotate(${sec * 14}deg)`,
        }}
      />

      {/* Bookend office window echo faintly behind final "?" */}
      {phase === 2 && (
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: 120,
            right: 120,
            height: 360,
            borderRadius: 28,
            border: '8px solid rgba(148,163,184,0.16)',
            boxShadow: 'inset 0 0 90px rgba(56,189,248,0.12)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Glossy stage platform */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 340,
          background: 'linear-gradient(180deg, rgba(30,58,138,0.55) 0%, #050912 100%)',
          borderTop: '4px solid rgba(250,204,21,0.55)',
        }}
      />
    </AbsoluteFill>
  );
};
