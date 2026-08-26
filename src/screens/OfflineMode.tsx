import { useApp } from '../context';

const statuses = [
  { label: 'AI Detection', status: 'ACTIVE', color: '#00D4AA', icon: '🧠' },
  { label: 'Location', status: 'AVAILABLE', color: '#4DA3FF', icon: '📍' },
  { label: 'Emergency Packet', status: 'STORED LOCALLY', color: '#FFA726', icon: '📦' },
  { label: 'Communication', status: 'WAITING FOR CONNECTION', color: '#4A5268', icon: '📡' },
];

export default function OfflineMode() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(10,20,40,0.5) 0%, transparent 60%)' }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full" style={{ background: '#FFA726' }}/>
          <span className="text-xs font-bold tracking-widest" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>📡 OFFLINE EMERGENCY MODE</span>
        </div>
        <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          No Connection
        </h2>
        <p className="text-sm mt-1" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Guardian continues protection offline. Emergency data stored locally.
        </p>
      </div>

      {/* Connection indicator */}
      <div className="mx-5 mb-5 px-5 py-4 rounded-2xl flex items-center gap-4"
        style={{ background: 'rgba(255,167,38,0.08)', border: '1px solid rgba(255,167,38,0.25)' }}>
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" stroke="rgba(255,167,38,0.2)" strokeWidth="2"/>
            <path d="M8 24a16 16 0 0 1 16-16M8 24a16 16 0 0 0 16 16" stroke="rgba(255,167,38,0.3)" strokeWidth="2" strokeLinecap="round"/>
            <path d="M32 16a12 12 0 0 1 8 8" stroke="#FFA726" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3"/>
          </svg>
          <div className="absolute" style={{ width: 2, height: 32, background: '#FF4444', borderRadius: 1, transform: 'rotate(45deg)' }}/>
        </div>
        <div>
          <p className="text-sm font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>No Network</p>
          <p className="text-xs" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>Guardian operating in offline mode</p>
        </div>
      </div>

      {/* Status rows */}
      <div className="px-5 mb-5">
        <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>CAPABILITY STATUS</p>
        <div className="flex flex-col gap-2">
          {statuses.map(s => (
            <div key={s.label} className="flex items-center gap-3 px-4 py-3.5 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-lg">{s.icon}</span>
              <span className="flex-1 text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{s.label}</span>
              <span className="text-[10px] font-bold px-2 py-1 rounded-full"
                style={{ color: s.color, background: `${s.color}15`, border: `1px solid ${s.color}30`, fontFamily: 'var(--font-mono)' }}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reconnect state */}
      <div className="mx-5 mb-5 px-4 py-4 rounded-2xl" style={{ background: 'rgba(77,163,255,0.07)', border: '1px solid rgba(77,163,255,0.18)' }}>
        <p className="text-xs font-semibold mb-2" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>ON RECONNECT</p>
        <p className="text-sm" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Emergency packet will be synchronized to contacts and emergency services automatically.
        </p>
        <div className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: 'rgba(0,212,170,0.1)' }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00D4AA' }}/>
          <span className="text-xs font-medium" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>Emergency packet ready · 1 incident stored</span>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('home')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#8A93A8', fontFamily: 'var(--font-display)' }}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
