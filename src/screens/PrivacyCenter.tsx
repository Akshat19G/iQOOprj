import { useApp } from '../context';

const rows = [
  { label: 'Camera', status: 'On-device processing', icon: CameraIcon, good: true },
  { label: 'Microphone', status: 'On-device processing', icon: MicIcon, good: true },
  { label: 'Location', status: 'Shared during Safety Session / Emergency', icon: LocationIcon, good: null },
  { label: 'Emergency Evidence', status: 'Temporary storage — auto-deletes in 24h', icon: VaultIcon, good: null },
  { label: 'Cloud Processing', status: 'Only when required — with your consent', icon: CloudIcon, good: false },
];

function CameraIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3L14.5 4z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>; }
function MicIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="9" y="2" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.8"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>; }
function LocationIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.7 2 6 4.7 6 8c0 5 6 13 6 13s6-8 6-13c0-3.3-2.7-6-6-6z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="8" r="2" stroke="currentColor" strokeWidth="1.8"/></svg>; }
function VaultIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.8"/><path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="19" cy="12" r="2" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function CloudIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" stroke="currentColor" strokeWidth="1.8"/></svg>; }

export default function PrivacyCenter() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="6" y="11" width="12" height="11" rx="2" stroke="#4DA3FF" strokeWidth="1.8"/>
            <path d="M9 11V7a3 3 0 0 1 6 0v4" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <span className="text-xs font-semibold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>PRIVACY CENTER</span>
        </div>
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Your Data, Your Control</h2>
        <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Everything Guardian does, explained.</p>
      </div>

      {/* Privacy score */}
      <div className="mx-5 mb-5 px-5 py-4 rounded-2xl flex items-center gap-4"
        style={{ background: 'linear-gradient(135deg, rgba(0,212,170,0.12), rgba(77,163,255,0.08))', border: '1px solid rgba(0,212,170,0.25)' }}>
        <div className="w-14 h-14 rounded-full flex flex-col items-center justify-center"
          style={{ background: 'rgba(0,212,170,0.15)', border: '2px solid rgba(0,212,170,0.4)' }}>
          <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#00D4AA' }}>A+</span>
        </div>
        <div>
          <p className="text-sm font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Privacy Score: Excellent</p>
          <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Most processing stays on-device</p>
        </div>
      </div>

      {/* Rows */}
      <div className="px-5 flex flex-col gap-2 mb-5">
        {rows.map(r => {
          const color = r.good === true ? '#00D4AA' : r.good === null ? '#4DA3FF' : '#FFA726';
          const statusLabel = r.good === true ? 'ON-DEVICE' : r.good === null ? 'CONDITIONAL' : 'MINIMAL';
          return (
            <div key={r.label} className="flex items-center gap-3 px-4 py-3.5 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ color }}><r.icon/></div>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{r.label}</p>
                <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{r.status}</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ color, background: `${color}18`, border: `1px solid ${color}30`, fontFamily: 'var(--font-mono)' }}>
                {statusLabel}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTAs */}
      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('evidence-vault')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          DELETE EMERGENCY DATA
        </button>
        <button onClick={() => navigate('settings')}
          className="w-full py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Privacy Settings
        </button>
      </div>
    </div>
  );
}
