import { useApp } from '../context';

const sensors = [
  { label: 'Motion Monitoring', status: 'ACTIVE', icon: MotionIcon, active: true },
  { label: 'Context Analysis', status: 'STANDBY', icon: BrainIcon, active: false },
  { label: 'Camera', status: 'STANDBY', icon: CameraIcon, active: false },
  { label: 'Microphone', status: 'STANDBY', icon: MicIcon, active: false },
  { label: 'Location', status: 'ACTIVE', icon: LocationIcon, active: true },
  { label: 'Battery Impact', status: 'LOW', icon: BatteryIcon, active: null },
];

function MotionIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function BrainIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 5a3 3 0 1 0-5.998.188 4 4 0 0 0-1.999 3.562 4 4 0 0 0 1.002 6.562A4 4 0 0 0 8 21a4 4 0 0 0 8 0 4 4 0 0 0 2.002-5.688 4 4 0 0 0 1-6.562A4 4 0 0 0 17.998 5.188 3 3 0 0 0 12 5z" stroke="currentColor" strokeWidth="1.8"/></svg>; }
function CameraIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3L14.5 4z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="1.8"/></svg>; }
function MicIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="9" y="2" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.8"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>; }
function LocationIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.7 2 6 4.7 6 8c0 5 6 13 6 13s6-8 6-13c0-3.3-2.7-6-6-6z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="8" r="2" stroke="currentColor" strokeWidth="1.8"/></svg>; }
function BatteryIcon() { return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="M22 11v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M6 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>; }

const pipeline = ['Monitor', 'Detect', 'Verify', 'Respond'];

export default function GuardianActive() {
  const { navigate, setGuardianActive, showToast } = useApp();

  const handleDeactivate = () => {
    setGuardianActive(false);
    showToast('Guardian deactivated');
    navigate('home');
  };

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      {/* Header */}
      <div className="px-5 pt-3 pb-4 flex items-center gap-3">
        <button onClick={() => navigate('home')} className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div>
          <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Guardian Active</h2>
          <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>9:42 PM · Koregaon Park</p>
        </div>
      </div>

      {/* Central shield */}
      <div className="flex flex-col items-center py-4">
        <div className="relative flex items-center justify-center" style={{ width: 180, height: 180 }}>
          <div className="absolute rounded-full animate-pulse-outer"
            style={{ width: 178, height: 178, border: '1px solid rgba(77,163,255,0.12)' }}/>
          <div className="absolute rounded-full animate-pulse-ring"
            style={{ width: 152, height: 152, border: '1.5px solid rgba(77,163,255,0.3)', background: 'radial-gradient(circle, rgba(77,163,255,0.08) 0%, transparent 70%)' }}/>
          <div className="relative flex flex-col items-center justify-center rounded-full glow-accent"
            style={{ width: 120, height: 120, background: 'linear-gradient(145deg, rgba(20,40,90,0.95), rgba(15,25,60,0.95))', border: '2px solid rgba(77,163,255,0.45)' }}>
            <svg width="44" height="48" viewBox="0 0 44 48" fill="none">
              <path d="M22 2L3 11v15c0 12 9 22 19 25 10-3 19-13 19-25V11L22 2z"
                fill="rgba(77,163,255,0.2)" stroke="#4DA3FF" strokeWidth="2"/>
              <path d="M14 24l5.5 5.5 10.5-10.5" stroke="#4DA3FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <h3 className="mt-4 text-base font-semibold text-center"
          style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>
          Guardian is actively protecting you
        </h3>
        <p className="text-xs mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>
          Monitoring quietly in the background
        </p>
      </div>

      {/* Pipeline */}
      <div className="mx-5 mb-5 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DETECTION PIPELINE</p>
        <div className="flex items-center gap-1">
          {pipeline.map((step, i) => (
            <div key={step} className="flex items-center gap-1 flex-1">
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className="w-full py-1.5 rounded-lg flex items-center justify-center"
                  style={{
                    background: i === 0 ? 'rgba(77,163,255,0.2)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${i === 0 ? 'rgba(77,163,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
                  }}>
                  <span className="text-[10px] font-semibold"
                    style={{ color: i === 0 ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-mono)' }}>
                    {step}
                  </span>
                </div>
              </div>
              {i < pipeline.length - 1 && (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
                  <path d="M2 5h6M6 3l2 2-2 2" stroke={i === 0 ? '#4DA3FF' : '#2a3040'} strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              )}
            </div>
          ))}
        </div>
        <p className="text-[10px] mt-2 leading-relaxed" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Camera & mic activate only when motion or audio anomaly is detected — not continuously.
        </p>
      </div>

      {/* Sensor status */}
      <div className="px-5 mb-5">
        <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SENSOR STATUS</p>
        <div className="flex flex-col gap-2">
          {sensors.map(s => (
            <div key={s.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ color: s.active === true ? '#4DA3FF' : s.active === null ? '#FFA726' : '#4A5268' }}>
                <s.icon/>
              </div>
              <span className="flex-1 text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{s.label}</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: s.active === true ? '#00D4AA' : s.active === null ? '#FFA726' : '#4A5268',
                  background: s.active === true ? 'rgba(0,212,170,0.12)' : s.active === null ? 'rgba(255,167,38,0.12)' : 'rgba(255,255,255,0.04)',
                }}>
                {s.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy note */}
      <div className="mx-5 mb-5 px-4 py-3 rounded-2xl flex items-start gap-3" style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
          <rect x="6" y="11" width="12" height="11" rx="2" stroke="#00D4AA" strokeWidth="1.8"/>
          <path d="M9 11V7a3 3 0 0 1 6 0v4" stroke="#00D4AA" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <p className="text-xs leading-relaxed" style={{ color: '#00D4AA', fontFamily: 'var(--font-body)' }}>
          Processing is on-device. Your data is not shared unless you explicitly confirm an emergency.
        </p>
      </div>

      {/* Actions */}
      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('suspicious-event')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,167,38,0.1)', border: '1px solid rgba(255,167,38,0.25)', color: '#FFA726', fontFamily: 'var(--font-display)' }}>
          Simulate Detection (Demo)
        </button>
        <button onClick={handleDeactivate}
          className="w-full py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Turn Off Guardian
        </button>
      </div>
    </div>
  );
}
