import { useState, useEffect } from 'react';
import { useApp } from '../context';

function useTime() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  return time;
}

function GuardianOrb({ active }: { active: boolean }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
      {/* Outermost ambient ring */}
      <div className="absolute rounded-full"
        style={{
          width: 220, height: 220,
          background: active
            ? 'radial-gradient(circle, rgba(77,163,255,0.09) 0%, transparent 68%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.025) 0%, transparent 68%)',
          animation: active ? 'pulse-ring-outer 3.2s ease-in-out infinite' : 'none',
        }} />
      {/* Mid ring */}
      <div className="absolute rounded-full"
        style={{
          width: 182, height: 182,
          border: `1px solid ${active ? 'rgba(77,163,255,0.22)' : 'rgba(255,255,255,0.055)'}`,
          background: active ? 'radial-gradient(circle, rgba(77,163,255,0.06) 0%, transparent 65%)' : 'none',
          animation: active ? 'pulse-ring 2.4s ease-in-out infinite' : 'none',
        }} />
      {/* Inner ring */}
      <div className="absolute rounded-full"
        style={{
          width: 152, height: 152,
          border: `1.5px solid ${active ? 'rgba(77,163,255,0.38)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: active ? '0 0 24px rgba(77,163,255,0.18) inset' : 'none',
        }} />
      {/* Core orb */}
      <div className="relative flex flex-col items-center justify-center rounded-full"
        style={{
          width: 126, height: 126,
          background: active
            ? 'linear-gradient(145deg, #1a3a6e 0%, #0e2248 55%, #0a1830 100%)'
            : 'linear-gradient(145deg, #1a1e2e 0%, #12151f 55%, #0c0e16 100%)',
          border: `2px solid ${active ? 'rgba(77,163,255,0.52)' : 'rgba(255,255,255,0.09)'}`,
          boxShadow: active
            ? '0 0 36px rgba(77,163,255,0.28), 0 0 80px rgba(77,163,255,0.1), inset 0 0 28px rgba(77,163,255,0.1)'
            : '0 4px 24px rgba(0,0,0,0.5)',
        }}>
        <svg width="38" height="43" viewBox="0 0 38 43" fill="none">
          <path d="M19 1.5L2.5 10v14c0 10.5 7.5 20.3 16.5 23 9-2.7 16.5-12.5 16.5-23V10L19 1.5z"
            fill={active ? 'rgba(77,163,255,0.22)' : 'rgba(255,255,255,0.05)'}
            stroke={active ? '#4DA3FF' : '#2e374d'}
            strokeWidth="1.6"/>
          {active && (
            <path d="M12 21l5 5 9-9"
              stroke="#4DA3FF" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 4px rgba(77,163,255,0.7))' }}/>
          )}
          {!active && (
            <path d="M14.5 21.5h9M19 17v9"
              stroke="#3a4255" strokeWidth="1.8"
              strokeLinecap="round"/>
          )}
        </svg>
        <span className="mt-1.5 text-[10px] font-bold tracking-[0.18em]"
          style={{ fontFamily: 'var(--font-mono)', color: active ? '#4DA3FF' : '#3a4255' }}>
          {active ? 'ACTIVE' : 'READY'}
        </span>
      </div>
      {/* Orbiting dot */}
      {active && (
        <div className="absolute rounded-full animate-orbit" style={{ width: 182, height: 182 }}>
          <div className="absolute" style={{
            top: -3, left: '50%', transform: 'translateX(-50%)',
            width: 6, height: 6, borderRadius: '50%',
            background: '#4DA3FF',
            boxShadow: '0 0 8px rgba(77,163,255,0.9)',
          }}/>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { navigate, guardianActive, setGuardianActive, showToast } = useApp();
  const now = useTime();

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dayStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

  const sensors = [
    { label: 'MOTION', icon: '📳', active: guardianActive, value: guardianActive ? 'ACTIVE' : 'OFF' },
    { label: 'LOCATION', icon: '📍', active: guardianActive, value: guardianActive ? 'GPS' : 'OFF' },
    { label: 'AUDIO', icon: '🎙️', active: false, value: 'STANDBY' },
    { label: 'CAMERA', icon: '📷', active: false, value: 'STANDBY' },
  ];

  const contacts = [
    { name: 'Mom', initial: 'M', online: true, rel: 'Family' },
    { name: 'Dad', initial: 'D', online: true, rel: 'Family' },
    { name: 'Riya', initial: 'R', online: false, rel: 'Friend' },
  ];

  const sessions = [
    { label: 'Walk to Metro', route: 'Koregaon Park → Pune Station', time: 'Yesterday · 22 min' },
    { label: 'Late office exit', route: 'Baner → Wakad', time: 'Mon · 35 min' },
  ];

  return (
    <div className="flex flex-col pb-4 screen-enter" style={{ minHeight: '100%', position: 'relative' }}>

      {/* Ambient hero gradient */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{
        height: 320,
        background: guardianActive
          ? 'radial-gradient(ellipse 100% 70% at 50% -5%, rgba(77,163,255,0.13) 0%, transparent 72%)'
          : 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(77,163,255,0.05) 0%, transparent 70%)',
        transition: 'background 1.2s ease',
      }}/>

      {/* Header */}
      <div className="relative px-5 pt-3 pb-2 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1.5 h-1.5 rounded-full"
              style={{
                background: guardianActive ? '#00D4AA' : '#4A5268',
                boxShadow: guardianActive ? '0 0 5px rgba(0,212,170,0.7)' : 'none',
              }}/>
            <span className="text-[10px] font-bold tracking-[0.18em]"
              style={{ fontFamily: 'var(--font-mono)', color: '#4A5268' }}>
              iQOO GUARDIAN
            </span>
          </div>
          <h2 className="text-xl font-bold leading-snug"
            style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
            {guardianActive ? 'Protection Active' : 'Guardian is ready'}
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{dayStr}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button onClick={() => navigate('quick-settings')}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="#8A93A8" strokeWidth="1.8"/>
              <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"
                stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="text-xs font-semibold tabular-nums"
            style={{ fontFamily: 'var(--font-mono)', color: '#4A5268' }}>
            {timeStr}
          </span>
        </div>
      </div>

      {/* Location + signal strip */}
      <div className="relative flex gap-2 px-5 mb-1 flex-wrap">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
            <path d="M5 0C2.79 0 1 1.79 1 4c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4z" fill="#4A5268"/>
            <circle cx="5" cy="4" r="1.5" fill="#0C0E14"/>
          </svg>
          <span className="text-[11px] font-medium" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>Koregaon Park, Pune</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(77,163,255,0.08)', border: '1px solid rgba(77,163,255,0.18)' }}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#4DA3FF', boxShadow: '0 0 4px rgba(77,163,255,0.8)' }}/>
          <span className="text-[11px] font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>82% · 5G</span>
        </div>
        {guardianActive && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)' }}>
            <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#00D4AA' }}/>
            <span className="text-[11px] font-semibold" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>LIVE</span>
          </div>
        )}
      </div>

      {/* Guardian orb */}
      <div className="relative flex flex-col items-center pt-3 pb-1">
        <GuardianOrb active={guardianActive} />
        <div className="mt-3 flex flex-col items-center gap-1.5">
          <p className="text-sm font-medium text-center px-6"
            style={{ color: guardianActive ? '#8A93A8' : '#4A5268', fontFamily: 'var(--font-body)' }}>
            {guardianActive ? 'Monitoring quietly — stays silent unless needed' : 'Tap below to start AI protection'}
          </p>
          {guardianActive && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full"
              style={{ background: 'rgba(0,212,170,0.07)', border: '1px solid rgba(0,212,170,0.18)' }}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 0.5L0.5 3v3c0 2.2 1.5 4.2 4.5 5 3-0.8 4.5-2.8 4.5-5V3L5 0.5z" fill="#00D4AA" opacity="0.6"/>
              </svg>
              <span className="text-[10px] font-semibold" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>
                AI CONFIDENCE 98% · NO THREATS
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Sensor grid */}
      <div className="relative px-5 mb-4">
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-[10px] font-bold tracking-[0.16em]" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SENSOR STATUS</p>
          <span className="text-[10px]" style={{ color: '#2e374d', fontFamily: 'var(--font-mono)' }}>
            {guardianActive ? '2 active' : 'All standby'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {sensors.map(s => (
            <div key={s.label} className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl"
              style={{
                background: s.active ? 'rgba(77,163,255,0.07)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${s.active ? 'rgba(77,163,255,0.2)' : 'rgba(255,255,255,0.06)'}`,
              }}>
              <div className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: s.active ? 'rgba(77,163,255,0.15)' : 'rgba(255,255,255,0.05)' }}>
                <span className="text-sm">{s.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-medium" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{s.label}</p>
                <p className="text-[11px] font-semibold" style={{ color: s.active ? '#4DA3FF' : '#2e374d', fontFamily: 'var(--font-mono)' }}>{s.value}</p>
              </div>
              <div className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: s.active ? '#4DA3FF' : '#2e374d', boxShadow: s.active ? '0 0 5px rgba(77,163,255,0.7)' : 'none' }}/>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency contacts */}
      <div className="relative px-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-bold tracking-[0.16em]" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>EMERGENCY CONTACTS</p>
          <button className="text-[11px] font-semibold"
            style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}
            onClick={() => navigate('family-guardian')}>
            Manage →
          </button>
        </div>
        <div className="flex gap-3">
          {contacts.map(c => (
            <div key={c.name} className="flex flex-col items-center gap-1.5">
              <div className="relative">
                {c.online && (
                  <div className="absolute rounded-full"
                    style={{
                      width: 48, height: 48, top: -2, left: -2,
                      border: '1.5px solid rgba(0,212,170,0.45)',
                      boxShadow: '0 0 10px rgba(0,212,170,0.22)',
                      borderRadius: '50%',
                    }}/>
                )}
                <div className="w-11 h-11 rounded-full flex items-center justify-center"
                  style={{
                    background: c.online
                      ? 'linear-gradient(135deg, rgba(0,212,170,0.2), rgba(77,163,255,0.15))'
                      : 'rgba(255,255,255,0.06)',
                    border: `1px solid ${c.online ? 'rgba(0,212,170,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  }}>
                  <span className="text-base font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>{c.initial}</span>
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full"
                  style={{
                    background: c.online ? '#00D4AA' : '#2e374d',
                    border: '2px solid #0C0E14',
                    boxShadow: c.online ? '0 0 6px rgba(0,212,170,0.6)' : 'none',
                  }}/>
              </div>
              <span className="text-[11px] font-medium" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>{c.name}</span>
              <span className="text-[10px]" style={{ color: '#2e374d', fontFamily: 'var(--font-mono)' }}>{c.rel}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent sessions */}
      <div className="relative px-5 mb-5">
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-[10px] font-bold tracking-[0.16em]" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>RECENT SESSIONS</p>
          <button className="text-[11px] font-semibold"
            style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}
            onClick={() => navigate('history')}>
            All history →
          </button>
        </div>
        <div className="flex flex-col rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.025)' }}>
          {sessions.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3 px-4 py-3"
              style={{ borderBottom: i < sessions.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.18)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="#00D4AA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{s.label}</p>
                <p className="text-[10px] mt-0.5 truncate" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{s.route}</p>
                <p className="text-[10px]" style={{ color: '#2e374d', fontFamily: 'var(--font-mono)' }}>{s.time}</p>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full shrink-0"
                style={{ background: 'rgba(0,212,170,0.1)', color: '#00D4AA', fontFamily: 'var(--font-mono)', border: '1px solid rgba(0,212,170,0.22)' }}>
                Safe
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA buttons */}
      <div className="relative px-5 flex flex-col gap-2.5">
        <button onClick={() => navigate('safety-session')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95 flex items-center justify-center gap-2"
          style={{
            background: 'rgba(77,163,255,0.09)',
            border: '1px solid rgba(77,163,255,0.22)',
            color: '#4DA3FF',
            fontFamily: 'var(--font-display)',
          }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#4DA3FF" strokeWidth="1.8"/>
            <path d="M12 7v5l3 3" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          Start Safety Session
        </button>

        {!guardianActive ? (
          <button
            onClick={() => { setGuardianActive(true); navigate('guardian-active'); }}
            className="w-full py-4 rounded-2xl text-sm font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #2563ba 0%, #4DA3FF 50%, #6C7CFF 100%)',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.06em',
              boxShadow: '0 8px 32px rgba(77,163,255,0.38), 0 2px 8px rgba(77,163,255,0.2)',
            }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 8v8c0 5.5 4.5 10.5 10 12 5.5-1.5 10-6.5 10-12V8L12 2z" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.9)" strokeWidth="1.4"/>
              <path d="M8 12l3 3 5-5" stroke="rgba(255,255,255,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            ACTIVATE GUARDIAN
          </button>
        ) : (
          <button
            onClick={() => { setGuardianActive(false); showToast('Guardian deactivated'); }}
            className="w-full py-4 rounded-2xl text-sm font-bold transition-all active:scale-95"
            style={{
              background: 'rgba(255,68,68,0.08)',
              border: '1.5px solid rgba(255,68,68,0.28)',
              color: '#FF4444',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.04em',
            }}>
            Deactivate Guardian
          </button>
        )}
      </div>

      {/* Emergency SOS */}
      <div className="relative flex justify-center mt-4">
        <button
          className="flex items-center gap-2 px-5 py-2.5 rounded-full transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.09)', border: '1px solid rgba(255,68,68,0.22)' }}
          onClick={() => navigate('suspicious-event')}>
          <div className="w-2 h-2 rounded-full animate-blink"
            style={{ background: '#FF4444', boxShadow: '0 0 6px rgba(255,68,68,0.7)' }}/>
          <span className="text-xs font-bold tracking-wide" style={{ color: '#FF4444', fontFamily: 'var(--font-display)' }}>Emergency SOS</span>
        </button>
      </div>
    </div>
  );
}
