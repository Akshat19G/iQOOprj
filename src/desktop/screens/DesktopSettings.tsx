import { useState } from 'react';
import type { DesktopScreen } from '../../types';

type Section = 'guardian' | 'sessions' | 'emergency' | 'privacy' | 'system' | 'accessibility';

const sectionItems: Record<Section, { label: string; sub: string; control?: 'toggle' | 'select'; value?: string | boolean }[]> = {
  guardian: [
    { label: 'Guardian Activation Method', sub: 'Quick Settings toggle + long press hold', control: 'select', value: 'Quick Settings + hold' },
    { label: 'Sensitivity Level', sub: 'How aggressively Guardian flags anomalies', control: 'select', value: 'High' },
    { label: 'AI Analysis Depth', sub: 'Depth of context analysis before escalating', control: 'select', value: 'Full context fusion' },
  ],
  sessions: [
    { label: 'Auto-end on arrival', sub: 'End session when geofence reached', control: 'toggle', value: true },
    { label: 'Notify contact on start', sub: 'Send SMS/notification when session begins', control: 'toggle', value: true },
    { label: 'Extend on approaching deadline', sub: 'Offer extension before auto-alerting', control: 'toggle', value: true },
  ],
  emergency: [
    { label: 'Emergency Contacts', sub: 'Mom, Dad · 2 contacts configured', control: 'select', value: 'Manage' },
    { label: 'Preferred Language', sub: 'AI voice agent language', control: 'select', value: 'English' },
    { label: 'Voice Interaction', sub: 'Enable voice responses during verification', control: 'toggle', value: true },
    { label: 'Auto-call AI Agent', sub: 'Call contact after no response', control: 'toggle', value: true },
    { label: 'Auto-call delay', sub: 'Time before auto-calling contact', control: 'select', value: '30 seconds' },
  ],
  privacy: [
    { label: 'Evidence Retention Period', sub: 'Auto-delete evidence after', control: 'select', value: '24 hours' },
    { label: 'Cloud Processing Consent', sub: 'Allow cloud AI when on-device is insufficient', control: 'toggle', value: false },
    { label: 'Anonymous Analytics', sub: 'Help improve Guardian with anonymized data', control: 'toggle', value: false },
  ],
  system: [
    { label: 'Battery Optimization', sub: 'Reduce sensors to extend battery during sessions', control: 'toggle', value: true },
    { label: 'Background Notifications', sub: 'Allow system notifications from Guardian', control: 'toggle', value: true },
    { label: 'Guardian Version', sub: 'v2.4.1 — latest', control: 'select', value: 'Check for updates' },
  ],
  accessibility: [
    { label: 'Voice-first Mode', sub: 'Control everything via voice during emergencies', control: 'toggle', value: true },
    { label: 'Large Emergency Buttons', sub: 'Increase touch target size', control: 'toggle', value: false },
    { label: 'High Contrast Mode', sub: 'Maximum contrast on all elements', control: 'toggle', value: false },
    { label: 'Vibration Feedback', sub: 'Haptic alerts for all Guardian events', control: 'toggle', value: true },
  ],
};

const sectionLabels: Record<Section, string> = {
  guardian: 'Guardian Core',
  sessions: 'Safety Sessions',
  emergency: 'Emergency Response',
  privacy: 'Privacy & Data',
  system: 'System',
  accessibility: 'Accessibility',
};

function ToggleControl({ on }: { on: boolean }) {
  const [val, setVal] = useState(on);
  return (
    <button onClick={() => setVal(v => !v)}
      className="relative rounded-full transition-all shrink-0"
      style={{ width: 40, height: 22, background: val ? '#4DA3FF' : 'rgba(255,255,255,0.1)', boxShadow: val ? '0 0 8px rgba(77,163,255,0.35)' : 'none' }}>
      <div className="absolute top-1 rounded-full transition-all"
        style={{ width: 16, height: 16, background: '#fff', left: val ? 21 : 3 }}/>
    </button>
  );
}

export default function DesktopSettings({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  const [activeSection, setActiveSection] = useState<Section>('guardian');

  return (
    <div className="flex h-full">
      {/* Section nav */}
      <div className="flex flex-col py-8 px-4 gap-1 shrink-0" style={{ width: 200, borderRight: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.015)' }}>
        <p className="text-[10px] font-bold tracking-widest mb-3 px-3" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>SETTINGS</p>
        {(Object.keys(sectionLabels) as Section[]).map(s => (
          <button key={s} onClick={() => setActiveSection(s)}
            className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: activeSection === s ? 'rgba(77,163,255,0.12)' : 'transparent',
              border: activeSection === s ? '1px solid rgba(77,163,255,0.22)' : '1px solid transparent',
              color: activeSection === s ? '#4DA3FF' : '#8A93A8',
              fontFamily: 'var(--font-body)',
            }}>
            {sectionLabels[s]}
          </button>
        ))}
      </div>

      {/* Settings detail */}
      <div className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>{sectionLabels[activeSection]}</h2>
        <p className="text-sm mb-6" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Configure your {sectionLabels[activeSection].toLowerCase()} preferences</p>

        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          {sectionItems[activeSection].map((item, i, arr) => (
            <div key={item.label} className="flex items-center gap-4 px-5 py-4"
              style={{ background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent', borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
              <div className="flex-1">
                <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{item.label}</p>
                <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{item.sub}</p>
              </div>
              {item.control === 'toggle' && typeof item.value === 'boolean' && (
                <ToggleControl on={item.value} />
              )}
              {item.control === 'select' && (
                <button className="px-3 py-1.5 rounded-lg text-xs font-medium"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>
                  {String(item.value)}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
