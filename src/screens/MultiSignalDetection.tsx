import { useState, useEffect } from 'react';
import { useApp } from '../context';

const signals = [
  { label: 'Motion', icon: '📳', color: '#FFA726', desc: 'High impact detected', angle: -120 },
  { label: 'Camera', icon: '📷', color: '#4DA3FF', desc: 'Person detected on ground', angle: -60 },
  { label: 'Audio', icon: '🎙️', color: '#6C7CFF', desc: 'Distress sound detected', angle: 60 },
  { label: 'Location', icon: '📍', color: '#00D4AA', desc: 'Road environment', angle: 120 },
];

function polarToXY(angle: number, r: number) {
  const rad = (angle - 90) * (Math.PI / 180);
  return { x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
}

export default function MultiSignalDetection() {
  const { navigate } = useApp();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 1600),
      setTimeout(() => setPhase(4), 2200),
      setTimeout(() => setPhase(5), 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const confidence = phase >= 5 ? 94 : 0;

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(40,10,10,0.4) 0%, transparent 50%)' }}>
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FFA726' }}/>
          <span className="text-xs font-bold tracking-widest" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>CONTEXT FUSION AI</span>
        </div>
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Analysing Situation
        </h2>
        <p className="text-sm mt-0.5" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>Fusing multiple signal sources</p>
      </div>

      {/* Node diagram */}
      <div className="flex justify-center my-2" style={{ height: 260 }}>
        <svg viewBox="0 0 100 100" style={{ width: 260, height: 260, overflow: 'visible' }}>
          {/* Lines from signals to center */}
          {signals.map((sig, i) => {
            const pos = polarToXY(sig.angle, 34);
            const active = phase >= i + 1;
            return (
              <line key={sig.label}
                x1={pos.x} y1={pos.y} x2="50" y2="50"
                stroke={active ? sig.color : 'rgba(255,255,255,0.06)'}
                strokeWidth={active ? '0.6' : '0.4'}
                strokeDasharray={active ? 'none' : '2 2'}
                style={{ transition: 'stroke 0.5s ease', filter: active ? `drop-shadow(0 0 2px ${sig.color})` : 'none' }}/>
            );
          })}

          {/* Signal nodes */}
          {signals.map((sig, i) => {
            const pos = polarToXY(sig.angle, 34);
            const active = phase >= i + 1;
            return (
              <g key={sig.label} style={{ transition: 'opacity 0.5s ease', opacity: active ? 1 : 0.3 }}>
                <circle cx={pos.x} cy={pos.y} r="8" fill={active ? `${sig.color}20` : 'rgba(255,255,255,0.04)'} stroke={active ? sig.color : 'rgba(255,255,255,0.1)'} strokeWidth="0.6"
                  style={{ filter: active ? `drop-shadow(0 0 4px ${sig.color}60)` : 'none' }}/>
                <text x={pos.x} y={pos.y + 0.8} textAnchor="middle" fontSize="6" fill={active ? sig.color : '#4A5268'} fontFamily="monospace" fontWeight="700">
                  {sig.icon}
                </text>
                <text x={pos.x} y={pos.y + 13} textAnchor="middle" fontSize="3.5" fill={active ? sig.color : '#4A5268'} fontFamily="monospace">
                  {sig.label}
                </text>
              </g>
            );
          })}

          {/* Central AI node */}
          <circle cx="50" cy="50" r="12" fill={phase >= 4 ? 'rgba(255,68,68,0.2)' : 'rgba(77,163,255,0.1)'} stroke={phase >= 4 ? '#FF4444' : '#4DA3FF'} strokeWidth="0.8"
            style={{ filter: phase >= 4 ? 'drop-shadow(0 0 6px rgba(255,68,68,0.6))' : 'drop-shadow(0 0 4px rgba(77,163,255,0.4))', transition: 'all 0.8s ease' }}/>
          <text x="50" y="48.5" textAnchor="middle" fontSize="4" fill={phase >= 4 ? '#FF4444' : '#4DA3FF'} fontFamily="monospace" fontWeight="700">Context</text>
          <text x="50" y="53" textAnchor="middle" fontSize="3.8" fill={phase >= 4 ? '#FF4444' : '#4DA3FF'} fontFamily="monospace" fontWeight="700">Fusion AI</text>

          {/* Confidence output arrow */}
          {phase >= 5 && (
            <g style={{ animation: 'fade-in 0.5s ease both' }}>
              <line x1="50" y1="62" x2="50" y2="70" stroke="#FF4444" strokeWidth="0.6"/>
              <polygon points="47,70 53,70 50,74" fill="#FF4444"/>
              <rect x="38" y="74" width="24" height="8" rx="2" fill="rgba(255,68,68,0.2)" stroke="#FF4444" strokeWidth="0.5"/>
              <text x="50" y="79.5" textAnchor="middle" fontSize="3.8" fill="#FF4444" fontFamily="monospace" fontWeight="800">94% CONF</text>
            </g>
          )}
        </svg>
      </div>

      {/* Signal cards */}
      <div className="px-5 flex flex-col gap-2 mb-4">
        {signals.map((sig, i) => (
          <div key={sig.label} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{
              animation: `slide-up 0.42s ease-out ${i * 0.15 + 0.3}s both`,
              background: phase >= i + 1 ? `${sig.color}0D` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${phase >= i + 1 ? `${sig.color}30` : 'rgba(255,255,255,0.05)'}`,
              transition: 'all 0.5s ease',
            }}>
            <span className="text-base">{sig.icon}</span>
            <div className="flex-1">
              <p className="text-xs font-semibold" style={{ color: phase >= i + 1 ? '#EEF1F7' : '#4A5268', fontFamily: 'var(--font-body)' }}>{sig.desc}</p>
            </div>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: phase >= i + 1 ? sig.color : '#2a3040' }}/>
          </div>
        ))}
      </div>

      {phase >= 5 && (
        <div className="px-5 animate-slide-up">
          <button onClick={() => navigate('context-verification')}
            className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, rgba(255,68,68,0.25), rgba(255,68,68,0.15))', border: '2px solid rgba(255,68,68,0.5)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
            View Context Verification →
          </button>
        </div>
      )}
    </div>
  );
}
