import { useState, useEffect } from 'react';
import { useApp } from '../context';

const signals = [
  { label: 'Motion anomaly detected', done: true, delay: 0 },
  { label: 'Camera context check', done: true, delay: 0.4 },
  { label: 'Audio analysis', done: true, delay: 0.8 },
  { label: 'Location context', done: true, delay: 1.2 },
];

function ConfidenceMeter({ value }: { value: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);
  const color = value >= 80 ? '#FF4444' : value >= 50 ? '#FFA726' : '#00D4AA';

  return (
    <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
      <svg width="140" height="140" viewBox="0 0 140 140" className="absolute">
        <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10"/>
        <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 70 70)"
          style={{
            transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)',
            filter: `drop-shadow(0 0 8px ${color}80)`,
          }}/>
      </svg>
      <div className="flex flex-col items-center z-10">
        <span className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color }}>{value}%</span>
        <span className="text-[10px] font-medium" style={{ fontFamily: 'var(--font-mono)', color: '#4A5268' }}>CONFIDENCE</span>
      </div>
    </div>
  );
}

function WaveformIndicator() {
  const bars = [3, 6, 9, 5, 8, 4, 7, 10, 6, 3];
  return (
    <div className="flex items-end gap-0.5" style={{ height: 16 }}>
      {bars.map((h, i) => (
        <div key={i} className="rounded-full" style={{
          width: 3, height: h, background: '#4DA3FF',
          animation: `wave-bar ${0.8 + i * 0.07}s ease-in-out ${i * 0.08}s infinite`,
          transformOrigin: 'bottom',
        }}/>
      ))}
    </div>
  );
}

export default function SuspiciousEvent() {
  const { navigate } = useApp();
  const [confidence, setConfidence] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setConfidence(94), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(60,15,15,0.4) 0%, transparent 40%)' }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FFA726' }}/>
          <span className="text-xs font-semibold tracking-widest" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>⚠ POSSIBLE EMERGENCY DETECTED</span>
        </div>
        <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Something seems wrong
        </h2>
        <p className="text-sm mt-1" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>Guardian is checking the situation</p>
      </div>

      {/* Confidence meter */}
      <div className="flex flex-col items-center py-4">
        <ConfidenceMeter value={confidence} />
        <div className="mt-3 flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)' }}>
          <span className="text-xs font-semibold" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>Emergency Confidence: {confidence}%</span>
        </div>
      </div>

      {/* Signals */}
      <div className="px-5 mb-5">
        <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SIGNALS DETECTED</p>
        <div className="flex flex-col gap-2">
          {signals.map((sig, i) => (
            <div key={sig.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                animation: `slide-up 0.42s ease-out ${sig.delay}s both`,
                background: 'rgba(255,68,68,0.07)',
                border: '1px solid rgba(255,68,68,0.18)',
              }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                style={{ background: 'rgba(255,68,68,0.2)' }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l2.5 2.5L10 3.5" stroke="#FF4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{sig.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Voice check */}
      <div className="mx-5 mb-5 px-4 py-3 rounded-2xl flex items-center gap-3"
        style={{ background: 'rgba(77,163,255,0.08)', border: '1px solid rgba(77,163,255,0.2)' }}>
        <WaveformIndicator />
        <p className="text-sm font-medium" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          "Are you okay?"
        </p>
      </div>

      {/* CTAs */}
      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('home')}
          className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, rgba(0,212,170,0.25), rgba(0,212,170,0.15))', border: '2px solid rgba(0,212,170,0.5)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
          I'M OKAY
        </button>
        <button onClick={() => navigate('ai-verification')}
          className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, rgba(255,68,68,0.25), rgba(255,68,68,0.15))', border: '2px solid rgba(255,68,68,0.5)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          I NEED HELP
        </button>
      </div>

      <p className="text-center text-xs mt-4" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
        No response in 30s → emergency auto-escalates
      </p>
    </div>
  );
}
