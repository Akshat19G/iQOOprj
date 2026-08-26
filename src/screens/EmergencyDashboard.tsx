import { useApp } from '../context';

const dataGrid = [
  { label: 'Incident', val: 'Possible Road Accident' },
  { label: 'Confidence', val: '94%', color: '#FF4444' },
  { label: 'Location', val: 'Live Location' },
  { label: 'Detected', val: '9:42 PM' },
  { label: 'Motion', val: 'High Impact', color: '#FFA726' },
  { label: 'Audio', val: 'Distress Detected', color: '#FFA726' },
  { label: 'Camera', val: 'Person Detected', color: '#4DA3FF' },
  { label: 'User Response', val: 'No Response', color: '#FF4444' },
  { label: 'Battery', val: '37%', color: '#FFA726' },
  { label: 'Network', val: '5G' },
  { label: 'Nearby Facility', val: 'Manipal Hospital · 1.2 km', color: '#4DA3FF' },
];

export default function EmergencyDashboard() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(80,5,5,0.6) 0%, rgba(40,5,5,0.3) 40%, transparent 70%)' }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-2 animate-emergency" style={{ display: 'inline-flex' }}>
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FF4444' }}/>
          <span className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>🚨 ACTIVE EMERGENCY</span>
        </div>
        <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Emergency Dashboard
        </h2>
        <p className="text-sm" style={{ color: '#FF4444', fontFamily: 'var(--font-body)' }}>Possible road accident · Responding now</p>
      </div>

      {/* Data grid */}
      <div className="mx-5 mb-4 rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,68,68,0.2)' }}>
        {dataGrid.map((row, i) => (
          <div key={row.label} className="flex items-center justify-between px-4 py-2.5"
            style={{ background: i % 2 === 0 ? 'rgba(255,68,68,0.04)' : 'rgba(255,68,68,0.02)', borderBottom: i < dataGrid.length - 1 ? '1px solid rgba(255,68,68,0.08)' : 'none' }}>
            <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.label}</span>
            <span className="text-xs font-semibold" style={{ color: row.color || '#EEF1F7', fontFamily: 'var(--font-mono)' }}>{row.val}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-5 mb-5 grid grid-cols-2 gap-3">
        <button onClick={() => navigate('ai-voice-agent')}
          className="py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all active:scale-95"
          style={{ background: 'rgba(77,163,255,0.12)', border: '1px solid rgba(77,163,255,0.3)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.82 18 19.44 19.44 0 0 1 8 14.18a19.79 19.79 0 0 1-3.92-9.02A2 2 0 0 1 6.05 3h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L10.09 10.91a16 16 0 0 0 5 5l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 23 17v-.08z" stroke="#4DA3FF" strokeWidth="1.8"/>
          </svg>
          <span className="text-xs font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>CALL CONTACT</span>
        </button>
        <button onClick={() => navigate('smart-location')}
          className="py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all active:scale-95"
          style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.7 2 6 4.7 6 8c0 5 6 13 6 13s6-8 6-13c0-3.3-2.7-6-6-6z" stroke="#00D4AA" strokeWidth="1.8"/>
            <circle cx="12" cy="8" r="2" stroke="#00D4AA" strokeWidth="1.8"/>
          </svg>
          <span className="text-xs font-semibold" style={{ color: '#00D4AA', fontFamily: 'var(--font-display)' }}>SHARE LOCATION</span>
        </button>
        <button onClick={() => navigate('smart-location')}
          className="py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all active:scale-95"
          style={{ background: 'rgba(255,167,38,0.1)', border: '1px solid rgba(255,167,38,0.25)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="16" rx="3" stroke="#FFA726" strokeWidth="1.8"/>
            <path d="M8 9h8M8 13h5" stroke="#FFA726" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <span className="text-xs font-semibold" style={{ color: '#FFA726', fontFamily: 'var(--font-display)' }}>VIEW FACILITY</span>
        </button>
        <button onClick={() => navigate('emergency-brief')}
          className="py-3.5 rounded-2xl flex flex-col items-center gap-1.5 transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M18 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h13l4-4V8a2 2 0 0 0-4-2z" stroke="#FF4444" strokeWidth="1.8"/>
          </svg>
          <span className="text-xs font-semibold" style={{ color: '#FF4444', fontFamily: 'var(--font-display)' }}>BRIEF</span>
        </button>
      </div>

      {/* Cancel */}
      <div className="px-5">
        <button onClick={() => navigate('home')}
          className="w-full py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: '#8A93A8', fontFamily: 'var(--font-display)' }}>
          Cancel Emergency Response
        </button>
      </div>
    </div>
  );
}
