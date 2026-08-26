import { useState } from 'react';
import { useApp } from '../context';

const toggles = [
  { id: 'voice', label: 'Voice-first Guardian', sub: 'Respond to emergencies using voice only', on: true },
  { id: 'large', label: 'Large Emergency Buttons', sub: 'Bigger touch targets for critical actions', on: false },
  { id: 'contrast', label: 'High Contrast Mode', sub: 'Maximum contrast for all UI elements', on: false },
  { id: 'vibration', label: 'Vibration Feedback', sub: 'Haptic alerts for all Guardian events', on: true },
  { id: 'confirm', label: 'Voice Confirmation', sub: 'Speak to confirm emergency cancellation', on: true },
  { id: 'simplified', label: 'Simplified Emergency Interface', sub: 'Single-tap emergency with minimal UI', on: false },
];

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)}
      className="relative shrink-0 rounded-full transition-all"
      style={{ width: 44, height: 24, background: on ? '#4DA3FF' : 'rgba(255,255,255,0.1)', boxShadow: on ? '0 0 10px rgba(77,163,255,0.4)' : 'none' }}>
      <div className="absolute top-0.5 rounded-full transition-all"
        style={{ width: 20, height: 20, background: '#fff', left: on ? 22 : 2, boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }}/>
    </button>
  );
}

export default function Accessibility() {
  const { navigate } = useApp();
  const [states, setStates] = useState<Record<string, boolean>>(
    Object.fromEntries(toggles.map(t => [t.id, t.on]))
  );

  const toggle = (id: string, v: boolean) => setStates(s => ({ ...s, [id]: v }));

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-3 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('settings')} className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div>
          <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Accessibility</h2>
          <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Guardian for everyone</p>
        </div>
      </div>

      {/* Note */}
      <div className="mx-5 mb-5 px-4 py-3 rounded-2xl flex items-start gap-3"
        style={{ background: 'rgba(77,163,255,0.07)', border: '1px solid rgba(77,163,255,0.15)' }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
          <circle cx="12" cy="12" r="10" stroke="#4DA3FF" strokeWidth="1.8"/>
          <path d="M12 8v4M12 16h.01" stroke="#4DA3FF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <p className="text-xs leading-relaxed" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          All accessibility settings take effect immediately and apply to emergency screens.
        </p>
      </div>

      {/* Toggles */}
      <div className="px-5 flex flex-col gap-2 mb-6">
        {toggles.map(t => (
          <div key={t.id} className="flex items-start gap-3 px-4 py-4 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${states[t.id] ? 'rgba(77,163,255,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
            <div className="flex-1">
              <p className="text-sm font-semibold" style={{ color: states[t.id] ? '#EEF1F7' : '#8A93A8', fontFamily: 'var(--font-body)' }}>{t.label}</p>
              <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{t.sub}</p>
            </div>
            <Toggle on={states[t.id]} onChange={v => toggle(t.id, v)}/>
          </div>
        ))}
      </div>

      <div className="px-5">
        <button className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 4px 16px rgba(77,163,255,0.3)' }}>
          Save Preferences
        </button>
      </div>
    </div>
  );
}
