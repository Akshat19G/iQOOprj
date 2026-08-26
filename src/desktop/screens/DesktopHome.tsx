import { useApp } from '../../context';
import type { DesktopScreen } from '../../types';

function GuardianRingDesktop({ active }: { active: boolean }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
      {active && (
        <>
          <div className="absolute rounded-full animate-pulse-outer" style={{ width: 138, height: 138, border: '1px solid rgba(77,163,255,0.15)' }}/>
          <div className="absolute rounded-full animate-pulse-ring" style={{ width: 116, height: 116, border: '1.5px solid rgba(77,163,255,0.3)', background: 'radial-gradient(circle, rgba(77,163,255,0.1) 0%, transparent 70%)' }}/>
        </>
      )}
      {!active && <div className="absolute rounded-full" style={{ width: 116, height: 116, border: '1.5px solid rgba(255,255,255,0.07)' }}/>}
      <div className="relative flex flex-col items-center justify-center rounded-full"
        style={{
          width: 92, height: 92,
          background: active ? 'linear-gradient(145deg, rgba(20,45,110,0.95), rgba(15,30,70,0.95))' : 'linear-gradient(145deg, rgba(18,22,32,0.95), rgba(12,14,20,0.95))',
          border: `2px solid ${active ? 'rgba(77,163,255,0.45)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: active ? '0 0 28px rgba(77,163,255,0.25), inset 0 0 18px rgba(77,163,255,0.08)' : 'none',
        }}>
        <svg width="28" height="31" viewBox="0 0 28 31" fill="none">
          <path d="M14 1.5L1.5 7v10c0 7.5 6 14 12.5 16.5 6.5-2.5 12.5-9 12.5-16.5V7L14 1.5z"
            fill={active ? 'rgba(77,163,255,0.22)' : 'rgba(255,255,255,0.05)'}
            stroke={active ? '#4DA3FF' : '#2a3040'} strokeWidth="1.5"/>
          {active && <path d="M8 16l4 4 7.5-7.5" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>}
        </svg>
        <span className="text-[9px] font-bold mt-0.5 tracking-widest"
          style={{ fontFamily: 'var(--font-mono)', color: active ? '#4DA3FF' : '#4A5268' }}>
          {active ? 'ACTIVE' : 'READY'}
        </span>
      </div>
    </div>
  );
}

export default function DesktopHome({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  const { guardianActive, setGuardianActive } = useApp();

  return (
    <div className="p-8">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Dashboard
        </h1>
        <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Koregaon Park, Pune · Aug 24, 2026 · 9:42 PM
        </p>
      </div>

      {/* Top row: Guardian status + contacts + system */}
      <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
        {/* Guardian status card */}
        <div className="col-span-1 p-6 rounded-2xl flex flex-col"
          style={{ background: guardianActive ? 'rgba(77,163,255,0.07)' : 'rgba(255,255,255,0.04)', border: `1px solid ${guardianActive ? 'rgba(77,163,255,0.22)' : 'rgba(255,255,255,0.07)'}`, boxShadow: guardianActive ? '0 0 32px rgba(77,163,255,0.08)' : 'none' }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>GUARDIAN STATUS</p>
              <h2 className="text-lg font-bold mt-1" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>
                {guardianActive ? 'Protection Active' : 'Guardian is ready'}
              </h2>
            </div>
            <button onClick={() => { setGuardianActive(!guardianActive); if (!guardianActive) navigate('guardian-active'); }}
              className="relative rounded-full shrink-0 transition-all"
              style={{ width: 44, height: 24, background: guardianActive ? '#4DA3FF' : 'rgba(255,255,255,0.1)', boxShadow: guardianActive ? '0 0 12px rgba(77,163,255,0.45)' : 'none' }}>
              <div className="absolute top-1 rounded-full transition-all"
                style={{ width: 18, height: 18, background: '#fff', left: guardianActive ? 22 : 3 }}/>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <GuardianRingDesktop active={guardianActive} />
            <div className="flex-1">
              <p className="text-sm" style={{ color: '#4A5268', fontFamily: 'var(--font-body)', lineHeight: 1.6 }}>
                {guardianActive ? 'Motion and location monitoring active. Camera and mic on standby.' : 'Click the toggle to begin AI safety monitoring.'}
              </p>
              <button
                onClick={() => { if (!guardianActive) setGuardianActive(true); navigate('guardian-active'); }}
                className="mt-3 px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
                style={{ background: guardianActive ? 'rgba(255,68,68,0.12)' : 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: guardianActive ? '#FF4444' : '#fff', fontFamily: 'var(--font-display)', boxShadow: guardianActive ? 'none' : '0 4px 16px rgba(77,163,255,0.3)' }}>
                {guardianActive ? 'Deactivate' : 'Activate Guardian'}
              </button>
            </div>
          </div>
        </div>

        {/* Emergency contacts */}
        <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-semibold tracking-widest mb-4" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>EMERGENCY CONTACTS</p>
          {[
            { name: 'Mom', rel: 'Family', color: '#00D4AA' },
            { name: 'Dad', rel: 'Family', color: '#00D4AA' },
            { name: 'Riya S.', rel: 'Friend', color: '#4A5268' },
          ].map(c => (
            <div key={c.name} className="flex items-center gap-3 py-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <div className="relative">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm"
                  style={{ background: `${c.color}18`, color: c.color, fontFamily: 'var(--font-display)' }}>
                  {c.name[0]}
                </div>
                <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full" style={{ background: c.color, border: '1.5px solid #070809' }}/>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{c.name}</p>
                <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{c.rel}</p>
              </div>
              <div className="flex gap-1.5">
                <button className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'rgba(77,163,255,0.1)' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.82 18a19.79 19.79 0 0 1-5-5 19.79 19.79 0 0 1-3.92-9.02A2 2 0 0 1 6.05 3h3a2 2 0 0 1 2 1.72c.127.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L10.09 10.91a16 16 0 0 0 5 5l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.573 2.81.7A2 2 0 0 1 23 17v-.08z" stroke="#4DA3FF" strokeWidth="1.8"/></svg>
                </button>
              </div>
            </div>
          ))}
          <button className="mt-3 text-xs font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
            + Add Contact
          </button>
        </div>

        {/* System status */}
        <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-semibold tracking-widest mb-4" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DEVICE STATUS</p>
          {[
            { label: 'Battery', val: '82%', color: '#4DA3FF', bar: 0.82 },
            { label: 'Network', val: '5G — Strong', color: '#00D4AA' },
            { label: 'Location', val: 'Koregaon Park, PUNE', color: '#4DA3FF' },
            { label: 'Guardian Version', val: '2.4.1', color: '#4A5268' },
          ].map(row => (
            <div key={row.label} className="py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.label}</span>
                <span className="text-xs font-semibold" style={{ color: row.color, fontFamily: 'var(--font-mono)' }}>{row.val}</span>
              </div>
              {row.bar !== undefined && (
                <div className="mt-1.5 rounded-full overflow-hidden" style={{ height: 3, background: 'rgba(255,255,255,0.07)' }}>
                  <div style={{ width: `${row.bar * 100}%`, height: '100%', background: row.color, borderRadius: 99 }}/>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row: Recent activity + sensors + quick actions */}
      <div className="grid gap-4" style={{ gridTemplateColumns: '2fr 1fr 1fr' }}>
        {/* Recent activity */}
        <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-semibold tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>RECENT ACTIVITY</p>
            <button onClick={() => navigate('history')} className="text-xs font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>View all</button>
          </div>
          {[
            { label: 'Safety Session — Walking Home', time: 'Today · 30 min', color: '#00D4AA' },
            { label: 'Guardian Activated', time: 'Today · 9:42 PM', color: '#4DA3FF' },
            { label: 'Safety Session — Late Office Exit', time: 'Yesterday · 35 min', color: '#00D4AA' },
          ].map(a => (
            <div key={a.label} className="flex items-center gap-3 py-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: a.color }}/>
              <div className="flex-1">
                <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{a.label}</p>
                <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{a.time}</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${a.color}12`, color: a.color, fontFamily: 'var(--font-mono)' }}>
                Safe
              </span>
            </div>
          ))}
        </div>

        {/* Sensor status */}
        <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-semibold tracking-widest mb-4" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SENSORS</p>
          {[
            { label: 'Motion', status: guardianActive ? 'ACTIVE' : 'OFF', color: guardianActive ? '#00D4AA' : '#4A5268' },
            { label: 'Location', status: guardianActive ? 'ACTIVE' : 'OFF', color: guardianActive ? '#00D4AA' : '#4A5268' },
            { label: 'Camera', status: 'STANDBY', color: '#4A5268' },
            { label: 'Audio', status: 'STANDBY', color: '#4A5268' },
            { label: 'AI Analysis', status: 'STANDBY', color: '#4A5268' },
          ].map(s => (
            <div key={s.label} className="flex items-center justify-between py-1.5">
              <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>{s.label}</span>
              <span className="text-[10px] font-bold" style={{ color: s.color, fontFamily: 'var(--font-mono)' }}>{s.status}</span>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="p-5 rounded-2xl flex flex-col gap-2" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-semibold tracking-widest mb-2" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>QUICK ACTIONS</p>
          {[
            { label: 'Start Safety Session', color: '#4DA3FF', screen: 'safety-session' as DesktopScreen },
            { label: 'Family Guardian', color: '#6C7CFF', screen: 'family-guardian' as DesktopScreen },
            { label: 'Privacy Center', color: '#00D4AA', screen: 'privacy-center' as DesktopScreen },
            { label: 'View History', color: '#FFA726', screen: 'history' as DesktopScreen },
          ].map(a => (
            <button key={a.label} onClick={() => navigate(a.screen)}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-left transition-all active:scale-95"
              style={{ background: `${a.color}0D`, border: `1px solid ${a.color}20`, color: a.color, fontFamily: 'var(--font-display)' }}>
              {a.label} →
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
