import { useApp } from '../context';

const signals = [
  { label: 'Impact Detection', val: 'High impact · 8.7 G-force', icon: '📳', status: 'CONFIRMED', color: '#FF4444' },
  { label: 'Camera Context', val: 'Person detected on ground', icon: '📷', status: 'CONFIRMED', color: '#FF4444' },
  { label: 'Audio Analysis', val: 'Distress sound · 82% match', icon: '🎙️', status: 'CONFIRMED', color: '#FF4444' },
  { label: 'Location Context', val: 'Road environment · 60 km/h zone', icon: '📍', status: 'CONFIRMED', color: '#FF4444' },
  { label: 'User Response', val: 'No response in 20 seconds', icon: '👤', status: 'NO RESPONSE', color: '#FFA726' },
];

export default function ContextVerification() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(60,10,10,0.45) 0%, transparent 50%)' }}>
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FF4444' }}/>
          <span className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>CONTEXT VERIFIED</span>
        </div>
        <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Impact Detected
        </h2>
        <p className="text-sm mt-1" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Guardian understands this situation — not just a motion threshold
        </p>
      </div>

      {/* Confidence badge */}
      <div className="mx-5 mb-4 px-5 py-4 rounded-2xl flex items-center justify-between"
        style={{ background: 'rgba(255,68,68,0.1)', border: '1.5px solid rgba(255,68,68,0.35)' }}>
        <div>
          <p className="text-xs font-semibold" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>EMERGENCY CONFIDENCE</p>
          <p className="text-4xl font-bold mt-1" style={{ fontFamily: 'var(--font-display)', color: '#FF4444', letterSpacing: '-0.02em' }}>94%</p>
        </div>
        <div className="relative w-16 h-16">
          <svg width="64" height="64" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,68,68,0.15)" strokeWidth="6"/>
            <circle cx="32" cy="32" r="26" fill="none" stroke="#FF4444" strokeWidth="6"
              strokeDasharray="163.4" strokeDashoffset="9.8"
              strokeLinecap="round" transform="rotate(-90 32 32)"
              style={{ filter: 'drop-shadow(0 0 6px rgba(255,68,68,0.6))' }}/>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>HIGH</span>
          </div>
        </div>
      </div>

      {/* Signal breakdown */}
      <div className="px-5 mb-4">
        <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>VERIFICATION BREAKDOWN</p>
        <div className="flex flex-col gap-2">
          {signals.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ animation: `slide-up 0.42s ease-out ${i * 0.08}s both`, background: 'rgba(255,68,68,0.05)', border: '1px solid rgba(255,68,68,0.14)' }}>
              <span className="text-base shrink-0">{s.icon}</span>
              <div className="flex-1">
                <p className="text-xs font-semibold" style={{ color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>{s.label}</p>
                <p className="text-sm" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{s.val}</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ color: s.color, background: `${s.color}18`, border: `1px solid ${s.color}30`, fontFamily: 'var(--font-mono)' }}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Why this matters */}
      <div className="mx-5 mb-5 px-4 py-3 rounded-2xl" style={{ background: 'rgba(108,124,255,0.07)', border: '1px solid rgba(108,124,255,0.2)' }}>
        <p className="text-xs font-semibold mb-1" style={{ color: '#6C7CFF', fontFamily: 'var(--font-mono)' }}>WHY HIGH CONFIDENCE?</p>
        <p className="text-xs leading-relaxed" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          All 4 signal types independently indicate an emergency. Combined with no user response, this matches a road accident pattern — not a false alarm.
        </p>
      </div>

      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('ai-verification')}
          className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, rgba(255,68,68,0.25), rgba(255,68,68,0.15))', border: '2px solid rgba(255,68,68,0.45)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          Begin Emergency Verification
        </button>
        <button onClick={() => navigate('home')}
          className="w-full py-3.5 rounded-2xl text-sm font-medium"
          style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)', color: '#00D4AA', fontFamily: 'var(--font-body)' }}>
          I'm Safe — Cancel
        </button>
      </div>
    </div>
  );
}
