import { useState } from 'react';
import { useApp } from '../context';

const members = [
  { name: 'Mom', rel: 'Family', status: 'safe' as const, detail: 'Last seen 2h ago' },
  { name: 'Dad', rel: 'Family', status: 'safe' as const, detail: 'Last seen 5h ago' },
  { name: 'You', rel: 'This device', status: 'emergency' as const, detail: 'Emergency detected · 9:42 PM' },
];

type Status = 'safe' | 'session' | 'emergency';

const statusConfig: Record<Status, { color: string; label: string; bg: string; border: string }> = {
  safe: { color: '#00D4AA', label: 'Safe', bg: 'rgba(0,212,170,0.1)', border: 'rgba(0,212,170,0.25)' },
  session: { color: '#4DA3FF', label: 'Safety Session', bg: 'rgba(77,163,255,0.1)', border: 'rgba(77,163,255,0.25)' },
  emergency: { color: '#FF4444', label: 'Emergency', bg: 'rgba(255,68,68,0.12)', border: 'rgba(255,68,68,0.35)' },
};

export default function FamilyGuardian() {
  const { navigate } = useApp();
  const [showEmergency, setShowEmergency] = useState(true);

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-4 pb-3">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Family Guardian</h2>
        <p className="text-sm mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Event-based visibility — not live tracking
        </p>
      </div>

      {/* Privacy note */}
      <div className="mx-5 mb-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: 'rgba(77,163,255,0.06)', border: '1px solid rgba(77,163,255,0.15)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <rect x="6" y="11" width="12" height="11" rx="2" stroke="#4DA3FF" strokeWidth="1.8"/>
          <path d="M9 11V7a3 3 0 0 1 6 0v4" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <p className="text-xs" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          Location is shared only during Safety Sessions or Emergencies
        </p>
      </div>

      {/* Member list */}
      <div className="px-5 flex flex-col gap-3 mb-6">
        {members.map(m => {
          const cfg = statusConfig[m.status];
          const isEmergency = m.status === 'emergency' && showEmergency;
          return (
            <div key={m.name} className="px-4 py-4 rounded-2xl"
              style={{
                background: isEmergency ? 'rgba(255,68,68,0.07)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${isEmergency ? 'rgba(255,68,68,0.25)' : 'rgba(255,255,255,0.07)'}`,
              }}>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                    style={{ background: `${cfg.color}18`, border: `1.5px solid ${cfg.color}35`, color: cfg.color, fontFamily: 'var(--font-display)' }}>
                    {m.name[0]}
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full"
                    style={{ background: cfg.color, border: '2px solid #12161F' }}/>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>{m.name}</p>
                  <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{m.rel}</p>
                </div>
                <div className="px-2.5 py-1 rounded-full" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                  <span className="text-[11px] font-semibold" style={{ color: cfg.color, fontFamily: 'var(--font-mono)' }}>
                    {cfg.label}
                  </span>
                </div>
              </div>

              {isEmergency && (
                <div className="mt-3 pt-3 border-t" style={{ borderColor: 'rgba(255,68,68,0.15)' }}>
                  <p className="text-xs mb-3" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>
                    Emergency detected · 9:42 PM · Possible road accident
                  </p>
                  <div className="flex gap-2">
                    <button onClick={() => navigate('ai-voice-agent')}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95"
                      style={{ background: 'rgba(77,163,255,0.15)', border: '1px solid rgba(77,163,255,0.35)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
                      Call Now
                    </button>
                    <button onClick={() => navigate('smart-location')}
                      className="flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95"
                      style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.3)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
                      View Location
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Toggle between states for demo */}
      <div className="px-5">
        <button onClick={() => setShowEmergency(s => !s)}
          className="w-full py-3 rounded-2xl text-xs font-medium transition-all"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#4A5268', fontFamily: 'var(--font-mono)' }}>
          Toggle emergency state (demo)
        </button>
      </div>
    </div>
  );
}
