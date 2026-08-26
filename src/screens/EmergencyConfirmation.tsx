import { useState, useEffect } from 'react';
import { useApp } from '../context';

function CountdownRing({ count, total }: { count: number; total: number }) {
  const r = 58;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - count / total);
  return (
    <div className="relative flex items-center justify-center" style={{ width: 160, height: 160 }}>
      <svg width="160" height="160" viewBox="0 0 160 160" className="absolute">
        <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,68,68,0.12)" strokeWidth="10"/>
        <circle cx="80" cy="80" r={r} fill="none" stroke="#FF4444" strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 80 80)"
          style={{ transition: 'stroke-dashoffset 0.9s linear', filter: 'drop-shadow(0 0 10px rgba(255,68,68,0.7))' }}/>
      </svg>
      <div className="flex flex-col items-center z-10">
        <span className="text-5xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#FF4444', letterSpacing: '-0.03em' }}>{count}</span>
        <span className="text-[10px] font-semibold" style={{ fontFamily: 'var(--font-mono)', color: '#4A5268' }}>SECONDS</span>
      </div>
    </div>
  );
}

export default function EmergencyConfirmation() {
  const { navigate } = useApp();
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count <= 0) {
      navigate('emergency-dashboard');
      return;
    }
    const t = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count, navigate]);

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(80,10,10,0.55) 0%, rgba(40,5,5,0.3) 40%, transparent 70%)' }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FF4444' }}/>
          <span className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>🚨 GUARDIAN MODE</span>
        </div>
        <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Emergency Activating
        </h2>
        <p className="text-sm mt-1" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>Possible road accident detected</p>
      </div>

      {/* Countdown */}
      <div className="flex flex-col items-center py-5">
        <CountdownRing count={count} total={5} />
        <p className="mt-3 text-sm font-medium" style={{ color: '#FF4444', fontFamily: 'var(--font-body)' }}>
          Notifying emergency contact in {count}s
        </p>
      </div>

      {/* Status data */}
      <div className="px-5 mb-5">
        <div className="rounded-2xl p-4 flex flex-col gap-3" style={{ background: 'rgba(255,68,68,0.06)', border: '1px solid rgba(255,68,68,0.18)' }}>
          {[
            { label: 'Emergency Confidence', val: '94%', color: '#FF4444' },
            { label: 'User Response', val: 'No response', color: '#FFA726' },
            { label: 'Location', val: 'Available — live GPS', color: '#00D4AA' },
            { label: 'Nearby Facility', val: 'Manipal Hospital · 1.2 km', color: '#4DA3FF' },
          ].map(row => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.label}</span>
              <span className="text-xs font-semibold" style={{ color: row.color, fontFamily: 'var(--font-mono)' }}>{row.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contact notification */}
      <div className="mx-5 mb-5 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base"
          style={{ background: 'rgba(77,163,255,0.15)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>M</div>
        <div className="flex-1">
          <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>Mom</p>
          <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>Will be notified automatically</p>
        </div>
        <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FFA726' }}/>
      </div>

      {/* Cancel */}
      <div className="px-5">
        <button onClick={() => navigate('home')}
          className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.15)', border: '2px solid rgba(255,68,68,0.4)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          CANCEL EMERGENCY
        </button>
        <p className="text-center text-xs mt-3" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Tap to cancel if you are safe
        </p>
      </div>
    </div>
  );
}
