import { useState, useEffect } from 'react';
import { useApp } from '../context';

type SessionState = 'setup' | 'active' | 'done';

const durations = ['15 min', '30 min', '1 hour', 'Custom'];

function TimerRing({ pct, label }: { pct: number; label: string }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  return (
    <div className="relative flex items-center justify-center" style={{ width: 128, height: 128 }}>
      <svg width="128" height="128" viewBox="0 0 128 128" className="absolute">
        <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
        <circle cx="64" cy="64" r={r} fill="none" stroke="#4DA3FF" strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 64 64)"
          style={{ filter: 'drop-shadow(0 0 6px rgba(77,163,255,0.5))' }}/>
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>{label}</span>
        <span className="text-[10px]" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>remaining</span>
      </div>
    </div>
  );
}

export default function SafetySession() {
  const { navigate } = useApp();
  const [state, setState] = useState<SessionState>('setup');
  const [selectedDur, setSelectedDur] = useState('30 min');
  const [seconds, setSeconds] = useState(30 * 60);

  useEffect(() => {
    if (state !== 'active') return;
    const interval = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) { setState('done'); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [state]);

  const totalSeconds = selectedDur === '15 min' ? 15 * 60 : selectedDur === '30 min' ? 30 * 60 : selectedDur === '1 hour' ? 60 * 60 : 30 * 60;
  const pct = seconds / totalSeconds;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timerLabel = `${mins}:${secs.toString().padStart(2, '0')}`;

  if (state === 'done') {
    return (
      <div className="flex flex-col items-center justify-center screen-enter px-8" style={{ minHeight: '100%' }}>
        <div className="relative flex items-center justify-center mb-6" style={{ width: 120, height: 120 }}>
          <div className="absolute rounded-full" style={{ width: 120, height: 120, background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)' }}/>
          <div className="w-20 h-20 rounded-full flex items-center justify-center glow-safe"
            style={{ background: 'linear-gradient(135deg, rgba(0,212,170,0.2), rgba(0,212,170,0.08))', border: '2px solid rgba(0,212,170,0.45)' }}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <path d="M7 18l7 7 15-15" stroke="#00D4AA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2 text-center" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>
          Safety Session Completed
        </h2>
        <p className="text-sm text-center mb-2" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          You arrived safely. Guardian monitored your journey.
        </p>
        <div className="px-4 py-2 rounded-full mb-8" style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)' }}>
          <span className="text-xs font-medium" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>Walking Home · 30 min</span>
        </div>
        <button onClick={() => setState('setup')}
          className="w-full py-4 rounded-2xl text-base font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#8A93A8', fontFamily: 'var(--font-display)' }}>
          Back to Sessions
        </button>
        <button onClick={() => navigate('home')} className="mt-3 py-2 text-sm" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          Go to Home
        </button>
      </div>
    );
  }

  if (state === 'active') {
    return (
      <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
        <div className="px-5 pt-3 pb-4 flex items-center gap-3">
          <button onClick={() => navigate('home')} className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div>
            <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Walking Home</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>
              <p className="text-xs" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>Session Active</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center py-6">
          <TimerRing pct={pct} label={timerLabel} />
          <p className="mt-3 text-sm" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Guardian monitoring active</p>
        </div>

        <div className="px-5 flex flex-col gap-3">
          {[
            { label: 'Destination', val: 'Home — Koregaon Park', icon: '🏠' },
            { label: 'Contact', val: 'Mom', icon: '👤' },
            { label: 'Location', val: 'Live · Tracking active', icon: '📍' },
          ].map(row => (
            <div key={row.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span className="text-base">{row.icon}</span>
              <div className="flex-1">
                <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.label}</p>
                <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{row.val}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 mt-5 flex flex-col gap-3">
          <button onClick={() => setState('done')}
            className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
            style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
            I've Arrived Safely
          </button>
          <button onClick={() => setState('setup')}
            className="w-full py-3.5 rounded-2xl text-sm font-medium"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
            End Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-3 pb-4">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Safety Session</h2>
        <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Guardian monitors your journey</p>
      </div>

      <div className="px-5 flex flex-col gap-4">
        {/* Title */}
        <div>
          <p className="text-xs font-semibold mb-2 tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SESSION NAME</p>
          <div className="px-4 py-3.5 rounded-2xl flex items-center gap-2"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>Walking Home</span>
          </div>
        </div>

        {/* Duration */}
        <div>
          <p className="text-xs font-semibold mb-2 tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DURATION</p>
          <div className="flex gap-2 flex-wrap">
            {durations.map(d => (
              <button key={d} onClick={() => setSelectedDur(d)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95"
                style={{
                  background: d === selectedDur ? 'rgba(77,163,255,0.2)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${d === selectedDur ? 'rgba(77,163,255,0.45)' : 'rgba(255,255,255,0.08)'}`,
                  color: d === selectedDur ? '#4DA3FF' : '#8A93A8',
                  fontFamily: 'var(--font-body)',
                }}>
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Destination */}
        <div>
          <p className="text-xs font-semibold mb-2 tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>DESTINATION</p>
          <div className="px-4 py-3.5 rounded-2xl flex items-center gap-2"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8.7 2 6 4.7 6 8c0 5 6 13 6 13s6-8 6-13c0-3.3-2.7-6-6-6z" stroke="#8A93A8" strokeWidth="1.8"/>
              <circle cx="12" cy="8" r="2" stroke="#8A93A8" strokeWidth="1.8"/>
            </svg>
            <span className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>Home</span>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold mb-2 tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>EMERGENCY CONTACT</p>
          <div className="px-4 py-3 rounded-2xl flex items-center gap-3"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center font-semibold"
              style={{ background: 'rgba(77,163,255,0.15)', color: '#4DA3FF', fontFamily: 'var(--font-display)', fontSize: 16 }}>M</div>
            <div>
              <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>Mom</p>
              <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>Family</p>
            </div>
            <div className="ml-auto w-2 h-2 rounded-full" style={{ background: '#00D4AA' }}/>
          </div>
        </div>

        <button onClick={() => { setState('active'); setSeconds(totalSeconds); }}
          className="w-full py-4 rounded-2xl text-base font-bold mt-2 transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 8px 28px rgba(77,163,255,0.35)' }}>
          START SAFETY SESSION
        </button>
      </div>
    </div>
  );
}
