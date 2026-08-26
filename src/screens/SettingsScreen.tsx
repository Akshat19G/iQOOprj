import { useApp } from '../context';

const sections = [
  {
    title: 'GUARDIAN',
    items: [
      { label: 'Guardian Activation', sub: 'Quick Settings + long press', nav: null },
      { label: 'Sensitivity Level', sub: 'High — detects subtle anomalies', nav: null },
    ],
  },
  {
    title: 'SAFETY SESSIONS',
    items: [
      { label: 'Auto-end on arrival', sub: 'Enabled', nav: null },
      { label: 'Notify contact on start', sub: 'Enabled', nav: null },
    ],
  },
  {
    title: 'EMERGENCY',
    items: [
      { label: 'Emergency Contacts', sub: 'Mom, Dad · 2 contacts', nav: null },
      { label: 'Preferred Language', sub: 'English', nav: null },
      { label: 'Voice Interaction', sub: 'Enabled — calm tone', nav: null },
      { label: 'Auto-call AI Agent', sub: 'After 30s no response', nav: null },
    ],
  },
  {
    title: 'PRIVACY',
    items: [
      { label: 'Privacy Center', sub: 'A+ rating', nav: 'privacy-center' as const },
      { label: 'Evidence Vault', sub: '1 incident stored', nav: 'evidence-vault' as const },
      { label: 'Evidence Retention', sub: '24 hours', nav: null },
      { label: 'Cloud Processing', sub: 'Only with consent', nav: null },
    ],
  },
  {
    title: 'SYSTEM',
    items: [
      { label: 'Offline Mode', sub: 'Available', nav: 'offline-mode' as const },
      { label: 'Battery Optimization', sub: 'Low impact mode', nav: null },
      { label: 'History', sub: 'View event timeline', nav: 'history' as const },
      { label: 'Accessibility', sub: 'Standard settings', nav: 'accessibility' as const },
      { label: 'Notifications', sub: 'All enabled', nav: null },
    ],
  },
];

export default function SettingsScreen() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col pb-8 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-4 pb-3">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Settings</h2>
      </div>

      {/* Profile card */}
      <div className="mx-5 mb-5 px-4 py-4 rounded-2xl flex items-center gap-3"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
          style={{ background: 'linear-gradient(135deg, rgba(77,163,255,0.25), rgba(108,124,255,0.2))', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
          A
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Aryan Mehta</p>
          <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>iQOO 13 · Guardian v2.4.1</p>
        </div>
        <div className="px-2 py-1 rounded-full" style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)' }}>
          <span className="text-[10px] font-semibold" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>PRO</span>
        </div>
      </div>

      {/* Sections */}
      {sections.map(section => (
        <div key={section.title} className="mb-4">
          <p className="px-5 text-[10px] font-semibold mb-1 tracking-widest"
            style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>
            {section.title}
          </p>
          <div className="mx-5 rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
            {section.items.map((item, i) => (
              <button key={item.label}
                onClick={() => item.nav && navigate(item.nav as Parameters<typeof navigate>[0])}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-all"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderBottom: i < section.items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  cursor: item.nav ? 'pointer' : 'default',
                }}>
                <div className="flex-1">
                  <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{item.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{item.sub}</p>
                </div>
                {item.nav && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="#4A5268" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* App info */}
      <div className="px-5 mt-2">
        <p className="text-center text-xs" style={{ color: '#2a3040', fontFamily: 'var(--font-mono)' }}>
          iQOO Guardian v2.4.1 · Build 241024
        </p>
      </div>
    </div>
  );
}
