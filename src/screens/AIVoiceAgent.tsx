import { useState, useEffect } from 'react';
import { useApp } from '../context';

const script = [
  { speaker: 'guardian', text: 'This is iQOO Guardian. A possible emergency has been detected.' },
  { speaker: 'guardian', text: 'The user has not responded for 35 seconds.' },
  { speaker: 'guardian', text: "The user's approximate location is being shared with you." },
  { speaker: 'guardian', text: 'Nearest facility: Manipal Hospital, 1.2 km away. Do you need directions?' },
];

function WaveformBig({ active }: { active: boolean }) {
  const bars = [5, 9, 13, 8, 16, 11, 7, 14, 10, 6, 12, 8, 15, 9, 5];
  return (
    <div className="flex items-end justify-center gap-1" style={{ height: 36 }}>
      {bars.map((h, i) => (
        <div key={i} className="rounded-full" style={{
          width: 4,
          height: active ? h : 4,
          background: 'linear-gradient(to top, #4DA3FF, #6C7CFF)',
          transition: 'height 0.2s ease',
          animation: active ? `wave-bar ${0.6 + i * 0.04}s ease-in-out ${i * 0.05}s infinite` : 'none',
          transformOrigin: 'bottom',
        }}/>
      ))}
    </div>
  );
}

export default function AIVoiceAgent() {
  const { navigate } = useApp();
  const [lineIdx, setLineIdx] = useState(0);
  const [speaking, setSpeaking] = useState(true);
  const [callTime, setCallTime] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCallTime(s => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (lineIdx >= script.length) return;
    setSpeaking(true);
    const delay = script[lineIdx].text.length * 55 + 800;
    const t = setTimeout(() => {
      setSpeaking(false);
      setTimeout(() => {
        if (lineIdx < script.length - 1) setLineIdx(i => i + 1);
      }, 600);
    }, delay);
    return () => clearTimeout(t);
  }, [lineIdx]);

  const mins = Math.floor(callTime / 60);
  const secs = callTime % 60;
  const timeStr = `${mins}:${secs.toString().padStart(2, '0')}`;

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%', background: 'linear-gradient(180deg, rgba(20,30,80,0.6) 0%, rgba(10,15,30,0.4) 50%, transparent 100%)' }}>
      {/* Header */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>
          <span className="text-xs font-semibold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>AI VOICE AGENT · LIVE</span>
        </div>
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>
          Guardian is calling Mom
        </h2>
      </div>

      {/* Contact display */}
      <div className="flex flex-col items-center py-6">
        <div className="relative mb-4">
          <div className="absolute rounded-full animate-pulse-ring"
            style={{ width: 116, height: 116, top: -8, left: -8, border: '1px solid rgba(77,163,255,0.3)' }}/>
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold"
            style={{ background: 'linear-gradient(135deg, rgba(77,163,255,0.25), rgba(108,124,255,0.2))', border: '2px solid rgba(77,163,255,0.4)', fontFamily: 'var(--font-display)', color: '#4DA3FF' }}>
            M
          </div>
        </div>
        <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Mom</h3>
        <p className="text-sm mt-1" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>Emergency contact · Family</p>
        <div className="flex items-center gap-2 mt-2 px-3 py-1 rounded-full"
          style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)' }}>
          <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#00D4AA' }}/>
          <span className="text-xs font-semibold" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>Connected · {timeStr}</span>
        </div>
      </div>

      {/* Waveform */}
      <div className="mx-5 mb-4 px-5 py-4 rounded-2xl flex flex-col gap-3 glass-blue">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'rgba(77,163,255,0.2)' }}>
            <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
              <path d="M6 0.5L0.5 3.5v4.5c0 3 2 5.5 5.5 6.5 3.5-1 5.5-3.5 5.5-6.5V3.5L6 0.5z" fill="#4DA3FF"/>
            </svg>
          </div>
          <span className="text-xs font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>Guardian AI · Speaking</span>
          {speaking && <div className="ml-auto w-2 h-2 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>}
        </div>
        <WaveformBig active={speaking} />
      </div>

      {/* Transcript */}
      <div className="px-5 mb-5">
        <p className="text-[10px] font-semibold mb-2 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>TRANSCRIPT</p>
        <div className="flex flex-col gap-2">
          {script.slice(0, lineIdx + 1).map((line, i) => (
            <div key={i} className="flex gap-2 animate-slide-up">
              <div className="w-1 rounded-full shrink-0 mt-1" style={{ background: '#4DA3FF', height: 'calc(100% - 4px)' }}/>
              <p className="text-sm leading-relaxed" style={{ color: i === lineIdx ? '#EEF1F7' : '#4A5268', fontFamily: 'var(--font-body)' }}>
                {line.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Info chips */}
      <div className="px-5 flex gap-2 mb-5 flex-wrap">
        {[
          { label: 'Location shared', color: '#00D4AA' },
          { label: '1.2 km to hospital', color: '#4DA3FF' },
          { label: 'Battery 37%', color: '#FFA726' },
        ].map(c => (
          <div key={c.label} className="px-3 py-1.5 rounded-full" style={{ background: `${c.color}12`, border: `1px solid ${c.color}30` }}>
            <span className="text-[11px] font-medium" style={{ color: c.color, fontFamily: 'var(--font-mono)' }}>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="px-5 flex flex-col gap-3">
        <button onClick={() => navigate('smart-location')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(77,163,255,0.12)', border: '1px solid rgba(77,163,255,0.3)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
          View Smart Location
        </button>
        <button onClick={() => navigate('home')}
          className="w-full py-3.5 rounded-2xl text-sm font-medium transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-body)' }}>
          End Call · Cancel Emergency
        </button>
      </div>
    </div>
  );
}
