import { useState } from 'react';
import { useApp } from '../../context';
import type { DesktopScreen } from '../../types';

type MStatus = 'safe' | 'session' | 'emergency';
const members = [
  { name: 'Mom', rel: 'Family · +91 98765 43210', status: 'safe' as MStatus, detail: 'Last active 2h ago', avatar: 'M' },
  { name: 'Dad', rel: 'Family · +91 98765 43211', status: 'safe' as MStatus, detail: 'Last active 5h ago', avatar: 'D' },
  { name: 'You (Aryan)', rel: 'This device', status: 'emergency' as MStatus, detail: 'Emergency detected · 9:42 PM · Possible road accident', avatar: 'A' },
];
const statusCfg: Record<MStatus, { dot: string; label: string; bg: string; border: string }> = {
  safe: { dot: '#00D4AA', label: 'Safe', bg: 'rgba(0,212,170,0.1)', border: 'rgba(0,212,170,0.25)' },
  session: { dot: '#4DA3FF', label: 'Safety Session', bg: 'rgba(77,163,255,0.1)', border: 'rgba(77,163,255,0.25)' },
  emergency: { dot: '#FF4444', label: 'Emergency', bg: 'rgba(255,68,68,0.1)', border: 'rgba(255,68,68,0.35)' },
};

export default function DesktopFamilyGuardian({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  const { emergencyActive } = useApp();
  const [showAlert] = useState(true);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>Family Guardian</h1>
          <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
            Event-based visibility — location shared only during sessions or emergencies
          </p>
        </div>
        <button className="px-4 py-2 rounded-xl text-xs font-semibold"
          style={{ background: 'rgba(77,163,255,0.1)', border: '1px solid rgba(77,163,255,0.25)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
          + Add Member
        </button>
      </div>

      {/* Emergency alert banner — shows when emergency detected */}
      {showAlert && (
        <div className="mb-5 px-5 py-4 rounded-2xl flex items-start gap-4 animate-slide-down"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1.5px solid rgba(255,68,68,0.35)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,68,68,0.2)', fontSize: 18 }}>🚨</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>LIVE EMERGENCY ALERT</span>
              <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#FF4444' }}/>
            </div>
            <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>
              Aryan Mehta — Possible Road Accident · 94% confidence
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
              Detected 9:42 PM · Koregaon Park, Pune · No user response
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="px-3 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
              style={{ background: 'rgba(77,163,255,0.15)', border: '1px solid rgba(77,163,255,0.35)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
              Call Now
            </button>
            <button className="px-3 py-2 rounded-xl text-xs font-bold transition-all active:scale-95"
              style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.3)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
              Live Location
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        {/* Members table/cards */}
        <div className="p-5 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px] font-semibold mb-4 tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>FAMILY MEMBERS · {members.length}</p>
          <div className="flex flex-col gap-3">
            {members.map(m => {
              const cfg = statusCfg[m.status];
              const isEmergency = m.status === 'emergency';
              return (
                <div key={m.name} className="p-4 rounded-xl"
                  style={{ background: isEmergency ? 'rgba(255,68,68,0.07)' : 'rgba(255,255,255,0.03)', border: `1px solid ${isEmergency ? 'rgba(255,68,68,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                        style={{ background: `${cfg.dot}18`, color: cfg.dot, fontFamily: 'var(--font-display)', fontSize: 16 }}>
                        {m.avatar}
                      </div>
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full" style={{ background: cfg.dot, border: '1.5px solid #0A0C12' }}/>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>{m.name}</p>
                      <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{m.rel}</p>
                    </div>
                    <div className="px-2.5 py-1 rounded-full" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                      <span className="text-[10px] font-bold" style={{ color: cfg.dot, fontFamily: 'var(--font-mono)' }}>{cfg.label}</span>
                    </div>
                  </div>
                  {isEmergency && (
                    <div className="mt-3 pt-3 border-t" style={{ borderColor: 'rgba(255,68,68,0.15)' }}>
                      <p className="text-xs mb-2" style={{ color: '#FF4444', fontFamily: 'var(--font-body)' }}>{m.detail}</p>
                      <div className="flex gap-2">
                        <button className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                          style={{ background: 'rgba(77,163,255,0.15)', border: '1px solid rgba(77,163,255,0.3)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
                          Call Now
                        </button>
                        <button className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                          style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.28)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
                          View Location
                        </button>
                        <button className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
                          Emergency Brief
                        </button>
                      </div>
                    </div>
                  )}
                  {!isEmergency && (
                    <p className="mt-2 text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{m.detail}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: info + recent */}
        <div className="flex flex-col gap-4">
          {/* Emergency brief preview */}
          <div className="p-4 rounded-2xl overflow-hidden" style={{ background: 'rgba(255,68,68,0.06)', border: '1px solid rgba(255,68,68,0.2)' }}>
            <p className="text-[10px] font-bold tracking-widest mb-3" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>🚨 EMERGENCY BRIEF RECEIVED</p>
            {[
              { k: 'Incident', v: 'Possible Road Accident' },
              { k: 'Confidence', v: '94%' },
              { k: 'Location', v: 'Koregaon Park, PUNE' },
              { k: 'Time', v: '9:42 PM' },
              { k: 'Nearest Hospital', v: '1.2 km' },
            ].map(r => (
              <div key={r.k} className="flex justify-between py-1.5" style={{ borderBottom: '1px solid rgba(255,68,68,0.08)' }}>
                <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{r.k}</span>
                <span className="text-xs font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-mono)' }}>{r.v}</span>
              </div>
            ))}
          </div>

          {/* Privacy reminder */}
          <div className="p-4 rounded-2xl" style={{ background: 'rgba(77,163,255,0.07)', border: '1px solid rgba(77,163,255,0.18)' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>PRIVACY POLICY</p>
            <p className="text-xs leading-relaxed" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
              Location data is only visible to family members during active Safety Sessions or confirmed Emergencies. No passive location tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
