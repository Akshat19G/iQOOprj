import { useState, useEffect } from 'react';
import type { DesktopScreen } from '../../types';

type SessionState = 'setup' | 'active' | 'done';
const durations = ['15 min', '30 min', '1 hour', 'Custom'];

function DesktopTimerRing({ pct, label }: { pct: number; label: string }) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative flex items-center justify-center" style={{ width: 160, height: 160 }}>
      <svg width="160" height="160" viewBox="0 0 160 160" className="absolute">
        <circle cx="80" cy="80" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
        <circle cx="80" cy="80" r={r} fill="none" stroke="#4DA3FF" strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round" transform="rotate(-90 80 80)"
          style={{ filter: 'drop-shadow(0 0 8px rgba(77,163,255,0.5))', transition: 'stroke-dashoffset 0.9s linear' }}/>
      </svg>
      <div className="flex flex-col items-center z-10">
        <span className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>{label}</span>
        <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>remaining</span>
      </div>
    </div>
  );
}

export default function DesktopSafetySession({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  const [state, setState] = useState<SessionState>('setup');
  const [dur, setDur] = useState('30 min');
  const [seconds, setSeconds] = useState(30 * 60);

  useEffect(() => {
    if (state !== 'active') return;
    const iv = setInterval(() => setSeconds(s => { if (s <= 1) { setState('done'); return 0; } return s - 1; }), 1000);
    return () => clearInterval(iv);
  }, [state]);

  const total = dur === '15 min' ? 15 * 60 : dur === '1 hour' ? 60 * 60 : 30 * 60;
  const pct = seconds / total;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timerLabel = `${mins}:${secs.toString().padStart(2, '0')}`;

  if (state === 'done') {
    return (
      <div className="p-8 flex flex-col items-center justify-center" style={{ minHeight: 600 }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
          style={{ background: 'rgba(0,212,170,0.15)', border: '2px solid rgba(0,212,170,0.4)', boxShadow: '0 0 32px rgba(0,212,170,0.2)' }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M7 18l7 7 15-15" stroke="#00D4AA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Safety Session Completed</h2>
        <p className="text-base mb-8" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>You arrived safely. Guardian monitored your journey.</p>
        <button onClick={() => { setState('setup'); navigate('home'); }}
          className="px-6 py-3 rounded-xl text-sm font-bold"
          style={{ background: 'rgba(77,163,255,0.1)', border: '1px solid rgba(77,163,255,0.25)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
          Return to Dashboard
        </button>
      </div>
    );
  }

  if (state === 'active') {
    return (
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>
              <span className="text-[10px] font-bold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>SESSION ACTIVE</span>
            </div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Walking Home</h1>
          </div>
          <button onClick={() => setState('done')}
            className="px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.3)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
            I've Arrived Safely
          </button>
        </div>
        <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {/* Timer */}
          <div className="p-6 rounded-2xl flex flex-col items-center" style={{ background: 'rgba(77,163,255,0.07)', border: '1px solid rgba(77,163,255,0.2)' }}>
            <DesktopTimerRing pct={pct} label={timerLabel} />
            <p className="mt-4 text-sm" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Guardian monitoring active</p>
          </div>
          {/* Session info */}
          <div className="p-5 rounded-2xl flex flex-col gap-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-semibold tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SESSION DETAILS</p>
            {[
              { k: 'Destination', v: 'Home — Koregaon Park' },
              { k: 'Contact', v: 'Mom' },
              { k: 'Location', v: 'Live · GPS active' },
              { k: 'Guardian', v: 'Active · Battery LOW' },
            ].map(r => (
              <div key={r.k} className="py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{r.k}</p>
                <p className="text-sm font-medium mt-0.5" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{r.v}</p>
              </div>
            ))}
            <button onClick={() => setState('setup')} className="mt-auto text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
              End Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Safety Session</h1>
        <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Guardian monitors your journey from start to finish</p>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="flex flex-col gap-4">
          {/* Form */}
          {[
            { label: 'SESSION NAME', val: 'Walking Home' },
            { label: 'DESTINATION', val: 'Home — Koregaon Park, Pune' },
          ].map(f => (
            <div key={f.label} className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-[10px] font-semibold tracking-widest mb-2" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{f.label}</p>
              <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{f.val}</p>
            </div>
          ))}

          {/* Duration */}
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-semibold tracking-widest mb-3" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DURATION</p>
            <div className="flex gap-2 flex-wrap">
              {durations.map(d => (
                <button key={d} onClick={() => setDur(d)}
                  className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{ background: d === dur ? 'rgba(77,163,255,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${d === dur ? 'rgba(77,163,255,0.4)' : 'rgba(255,255,255,0.08)'}`, color: d === dur ? '#4DA3FF' : '#8A93A8', fontFamily: 'var(--font-body)' }}>
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Contact */}
          <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-[10px] font-semibold tracking-widest mb-3" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>EMERGENCY CONTACT</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                style={{ background: 'rgba(77,163,255,0.15)', color: '#4DA3FF', fontFamily: 'var(--font-display)', fontSize: 18 }}>M</div>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Mom</p>
                <p className="text-xs" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>Available · Family</p>
              </div>
            </div>
          </div>

          {/* Guardian info */}
          <div className="p-5 rounded-2xl flex-1" style={{ background: 'rgba(77,163,255,0.06)', border: '1px solid rgba(77,163,255,0.15)' }}>
            <p className="text-xs font-semibold mb-3" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>WHAT GUARDIAN MONITORS</p>
            {['Continuous location tracking', 'Motion anomaly detection', 'AI context analysis if triggered', 'Auto-alert contact if no arrival'].map(i => (
              <div key={i} className="flex items-center gap-2 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#4DA3FF' }}/>
                <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>{i}</span>
              </div>
            ))}
          </div>

          <button onClick={() => { setState('active'); setSeconds(total); }}
            className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 8px 28px rgba(77,163,255,0.3)' }}>
            START SAFETY SESSION
          </button>
        </div>
      </div>
    </div>
  );
}
