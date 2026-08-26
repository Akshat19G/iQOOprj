import type { DesktopScreen } from '../../types';

const privacyRows = [
  { label: 'Camera', desc: 'Only activates on detected motion anomaly — never continuously', status: 'ON-DEVICE', color: '#00D4AA', detail: 'Uses on-device ML (MediaPipe) · No cloud upload' },
  { label: 'Microphone', desc: 'Only activates on detected motion anomaly — never continuously', status: 'ON-DEVICE', color: '#00D4AA', detail: 'Uses on-device audio classifier · No cloud upload' },
  { label: 'Motion / Accelerometer', desc: 'Continuous lightweight monitoring while Guardian is ON', status: 'ON-DEVICE', color: '#00D4AA', detail: 'Processed locally on the motion coprocessor' },
  { label: 'Location / GPS', desc: 'Shared with contacts during active Safety Session or Emergency', status: 'CONDITIONAL', color: '#4DA3FF', detail: 'Encrypted in transit · Deleted after session ends' },
  { label: 'Emergency Evidence', desc: 'Audio/video clips stored encrypted on-device after an incident', status: 'TEMPORARY', color: '#FFA726', detail: 'Auto-deletes in 24h unless you explicitly save it' },
  { label: 'Cloud AI Processing', desc: 'Used only when on-device confidence is below threshold and you confirm', status: 'MINIMAL', color: '#FFA726', detail: 'Always requires explicit consent · Data deleted after analysis' },
  { label: 'Emergency Contact Data', desc: 'Names and phone numbers stored locally — never uploaded to Guardian servers', status: 'ON-DEVICE', color: '#00D4AA', detail: 'Exported from contacts app · No sync to cloud' },
];

export default function DesktopPrivacyCenter({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <rect x="6" y="11" width="12" height="11" rx="2" stroke="#4DA3FF" strokeWidth="1.8"/>
              <path d="M9 11V7a3 3 0 0 1 6 0v4" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <span className="text-[10px] font-bold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>PRIVACY CENTER</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>Your Data, Your Control</h1>
          <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Transparent explanation of every data category Guardian touches</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center"
            style={{ background: 'rgba(0,212,170,0.1)', border: '2px solid rgba(0,212,170,0.35)' }}>
            <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#00D4AA' }}>A+</span>
          </div>
          <span className="text-xs" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>Privacy Score</span>
        </div>
      </div>

      {/* Privacy table */}
      <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="grid px-5 py-3" style={{ gridTemplateColumns: '1fr 2fr 1fr 1.5fr', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {['Data Type', 'Usage Policy', 'Status', 'Technical Detail'].map(h => (
            <span key={h} className="text-[10px] font-bold tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{h}</span>
          ))}
        </div>
        {privacyRows.map((r, i) => (
          <div key={r.label} className="grid px-5 py-4 items-start"
            style={{ gridTemplateColumns: '1fr 2fr 1fr 1.5fr', borderBottom: i < privacyRows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
            <p className="text-sm font-semibold pr-4" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{r.label}</p>
            <p className="text-xs leading-relaxed pr-4" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>{r.desc}</p>
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                style={{ color: r.color, background: `${r.color}18`, border: `1px solid ${r.color}30`, fontFamily: 'var(--font-mono)' }}>
                {r.status}
              </span>
            </div>
            <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{r.detail}</p>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <button className="px-5 py-3 rounded-xl text-sm font-bold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          Delete All Emergency Data
        </button>
        <button onClick={() => navigate('settings')}
          className="px-5 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          Privacy Settings
        </button>
        <button className="px-5 py-3 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(77,163,255,0.08)', border: '1px solid rgba(77,163,255,0.2)', color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          Download Privacy Report
        </button>
      </div>
    </div>
  );
}
