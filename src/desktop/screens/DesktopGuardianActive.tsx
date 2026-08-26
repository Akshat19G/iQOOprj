import { useApp } from '../../context';
import type { DesktopScreen } from '../../types';

const sensors = [
  { label: 'Motion Monitoring', status: 'ACTIVE', color: '#00D4AA', icon: '📳', active: true },
  { label: 'Location Tracking', status: 'ACTIVE', color: '#00D4AA', icon: '📍', active: true },
  { label: 'Context Analysis', status: 'STANDBY', color: '#4A5268', icon: '🧠', active: false },
  { label: 'Camera', status: 'STANDBY', color: '#4A5268', icon: '📷', active: false },
  { label: 'Microphone', status: 'STANDBY', color: '#4A5268', icon: '🎙️', active: false },
  { label: 'Battery Impact', status: 'LOW', color: '#FFA726', icon: '🔋', active: null },
];

const pipeline = [
  { label: 'Monitor', desc: 'Motion + GPS continuous', active: true, color: '#4DA3FF' },
  { label: 'Detect', desc: 'Anomaly threshold check', active: false, color: '#4A5268' },
  { label: 'Understand', desc: 'Camera + audio + AI fusion', active: false, color: '#4A5268' },
  { label: 'Verify', desc: 'User confirmation', active: false, color: '#4A5268' },
];

export default function DesktopGuardianActive({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  const { guardianActive, setGuardianActive, showToast } = useApp();

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>
            <span className="text-[10px] font-bold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>GUARDIAN ACTIVE</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
            AI Protection Running
          </h1>
          <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
            Guardian is actively monitoring for unusual situations
          </p>
        </div>
        <button onClick={() => { setGuardianActive(false); showToast('Guardian deactivated'); navigate('home'); }}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          Turn Off Guardian
        </button>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
        {/* Left: Status + pipeline */}
        <div className="flex flex-col gap-4">
          {/* Guardian visual */}
          <div className="p-6 rounded-2xl flex flex-col items-center"
            style={{ background: 'rgba(77,163,255,0.06)', border: '1px solid rgba(77,163,255,0.18)' }}>
            <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
              <div className="absolute rounded-full animate-pulse-outer" style={{ width: 138, height: 138, border: '1px solid rgba(77,163,255,0.18)' }}/>
              <div className="absolute rounded-full animate-pulse-ring" style={{ width: 114, height: 114, border: '1.5px solid rgba(77,163,255,0.35)', background: 'radial-gradient(circle, rgba(77,163,255,0.1) 0%, transparent 70%)' }}/>
              <div className="relative flex flex-col items-center justify-center rounded-full"
                style={{ width: 88, height: 88, background: 'linear-gradient(145deg, rgba(20,45,110,0.95), rgba(15,30,70,0.95))', border: '2px solid rgba(77,163,255,0.45)', boxShadow: '0 0 28px rgba(77,163,255,0.25)' }}>
                <svg width="36" height="40" viewBox="0 0 36 40" fill="none">
                  <path d="M18 2L2 9v12c0 10 7 18 16 20 9-2 16-10 16-20V9L18 2z" fill="rgba(77,163,255,0.22)" stroke="#4DA3FF" strokeWidth="2"/>
                  <path d="M11 19.5l5 5 9-9" stroke="#4DA3FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="mt-3 text-sm font-semibold text-center" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>
              Guardian is actively protecting you
            </p>
            <p className="text-xs mt-1 text-center" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>
              Since 9:42 PM · 18 min
            </p>
          </div>

          {/* Pipeline */}
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-semibold mb-4 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DETECTION PIPELINE</p>
            <div className="flex flex-col gap-2">
              {pipeline.map((p, i) => (
                <div key={p.label} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold"
                    style={{ background: p.active ? 'rgba(77,163,255,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${p.active ? 'rgba(77,163,255,0.4)' : 'rgba(255,255,255,0.08)'}`, color: p.active ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-mono)' }}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold" style={{ color: p.active ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-display)' }}>{p.label}</p>
                    <p className="text-[10px]" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{p.desc}</p>
                  </div>
                  {p.active && <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>}
                  {!p.active && <div className="w-2 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}/>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sensor status board */}
        <div className="flex flex-col gap-4">
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-semibold mb-4 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SENSOR STATUS BOARD</p>
            <div className="grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
              {sensors.map(s => (
                <div key={s.label} className="flex items-center gap-3 px-3 py-3 rounded-xl"
                  style={{ background: s.active === true ? 'rgba(0,212,170,0.07)' : 'rgba(255,255,255,0.03)', border: `1px solid ${s.active === true ? 'rgba(0,212,170,0.2)' : 'rgba(255,255,255,0.05)'}` }}>
                  <span className="text-base">{s.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{s.label}</p>
                    <p className="text-[10px] font-bold" style={{ color: s.color, fontFamily: 'var(--font-mono)' }}>{s.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy note */}
          <div className="px-5 py-4 rounded-2xl flex items-start gap-3"
            style={{ background: 'rgba(0,212,170,0.07)', border: '1px solid rgba(0,212,170,0.2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
              <rect x="6" y="11" width="12" height="11" rx="2" stroke="#00D4AA" strokeWidth="1.8"/>
              <path d="M9 11V7a3 3 0 0 1 6 0v4" stroke="#00D4AA" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>ON-DEVICE PROCESSING</p>
              <p className="text-xs leading-relaxed" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
                Camera and microphone only activate on suspicion — not continuously. All processing stays on-device unless you confirm an emergency.
              </p>
            </div>
          </div>

          {/* Demo trigger */}
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,167,38,0.06)', border: '1px solid rgba(255,167,38,0.18)' }}>
            <p className="text-[10px] font-semibold mb-3 tracking-widest" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>DEMO SIMULATION</p>
            <p className="text-xs mb-3" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
              Trigger a simulated emergency detection event to see the full flow.
            </p>
            <button className="px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
              style={{ background: 'rgba(255,167,38,0.15)', border: '1px solid rgba(255,167,38,0.3)', color: '#FFA726', fontFamily: 'var(--font-display)' }}>
              Simulate Detection Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
