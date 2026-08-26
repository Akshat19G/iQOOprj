import { useApp } from '../context';

const tiles = [
  { id: 'guardian', label: 'Guardian', isGuardian: true },
  { id: 'wifi', label: 'Wi-Fi', on: true },
  { id: 'bt', label: 'Bluetooth', on: true },
  { id: 'dnd', label: 'Do Not Dist.', on: false },
  { id: 'torch', label: 'Torch', on: false },
  { id: 'rotation', label: 'Auto-rotate', on: true },
  { id: 'loc', label: 'Location', on: true },
  { id: 'nfc', label: 'NFC', on: false },
];

function QSTile({ label, isGuardian, on, onToggle }: { label: string; isGuardian?: boolean; on: boolean; onToggle?: () => void }) {
  const color = on ? (isGuardian ? '#4DA3FF' : '#EEF1F7') : '#4A5268';
  const bg = on
    ? isGuardian
      ? 'rgba(77,163,255,0.22)'
      : 'rgba(255,255,255,0.12)'
    : 'rgba(255,255,255,0.05)';
  const border = on
    ? isGuardian
      ? '1px solid rgba(77,163,255,0.45)'
      : '1px solid rgba(255,255,255,0.18)'
    : '1px solid rgba(255,255,255,0.07)';

  return (
    <button onClick={onToggle}
      className="flex flex-col items-start p-3 rounded-2xl transition-all active:scale-95 gap-2"
      style={{ background: bg, border, boxShadow: on && isGuardian ? '0 0 16px rgba(77,163,255,0.2)' : 'none' }}>
      <div style={{ color }}>
        {isGuardian ? (
          <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
            <path d="M10 1L1 5.5v7.5c0 5.5 4 10.5 9 12 5-1.5 9-6.5 9-12V5.5L10 1z"
              fill={on ? 'rgba(77,163,255,0.3)' : 'none'} stroke={color} strokeWidth="1.8"/>
            {on && <path d="M6.5 11l2.5 2.5 5-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>}
          </svg>
        ) : (
          <div className="w-5 h-5 rounded-md" style={{ background: color, opacity: 0.8 }}/>
        )}
      </div>
      <div>
        <p className="text-[11px] font-semibold leading-none" style={{ color, fontFamily: 'var(--font-body)' }}>{label}</p>
        {isGuardian && (
          <p className="text-[9px] mt-0.5 font-medium" style={{ color: on ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-mono)' }}>
            {on ? 'ON' : 'OFF'}
          </p>
        )}
      </div>
    </button>
  );
}

export default function QuickSettings() {
  const { navigate, guardianActive, setGuardianActive, showToast } = useApp();

  const toggleGuardian = () => {
    const next = !guardianActive;
    setGuardianActive(next);
    if (next) {
      showToast('Guardian activated');
      setTimeout(() => navigate('guardian-active'), 1200);
    } else {
      showToast('Guardian deactivated');
    }
  };

  return (
    <div className="flex flex-col screen-enter" style={{ minHeight: '100%', background: '#0C0E14' }}>
      {/* QS header */}
      <div className="px-5 py-4">
        <div className="flex items-center justify-between mb-1">
          <button onClick={() => navigate('home')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Quick Settings</p>
          <div className="w-5"/>
        </div>
      </div>

      {/* Android shade handle */}
      <div className="flex justify-center mb-4">
        <div className="rounded-full" style={{ width: 40, height: 4, background: 'rgba(255,255,255,0.12)' }}/>
      </div>

      {/* Brightness */}
      <div className="px-5 mb-5">
        <div className="flex items-center gap-3">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" stroke="#8A93A8" strokeWidth="1.8"/>
            <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
              stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <div className="flex-1 rounded-full" style={{ height: 4, background: 'rgba(255,255,255,0.1)' }}>
            <div className="rounded-full" style={{ width: '65%', height: '100%', background: '#EEF1F7' }}/>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="6" stroke="#EEF1F7" strokeWidth="1.8"/>
            <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
              stroke="#EEF1F7" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {/* Tiles grid */}
      <div className="px-4 mb-6">
        <div className="grid grid-cols-4 gap-2">
          {tiles.map(tile => (
            <QSTile
              key={tile.id}
              label={tile.label}
              isGuardian={tile.isGuardian}
              on={tile.isGuardian ? guardianActive : tile.on ?? false}
              onToggle={tile.isGuardian ? toggleGuardian : undefined}
            />
          ))}
        </div>
      </div>

      {/* Guardian expanded info */}
      {guardianActive && (
        <div className="mx-5 mb-4 p-4 rounded-2xl animate-slide-down" style={{ background: 'rgba(77,163,255,0.08)', border: '1px solid rgba(77,163,255,0.2)' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full animate-blink" style={{ background: '#4DA3FF' }}/>
            <span className="text-xs font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>GUARDIAN ACTIVE</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
            Motion and location monitoring active. Camera and mic on standby — activates only if an anomaly is detected.
          </p>
          <button onClick={() => navigate('guardian-active')}
            className="mt-2 text-xs font-medium" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
            View details →
          </button>
        </div>
      )}

      {/* System info */}
      <div className="px-5">
        <div className="flex items-center gap-4 py-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: '#4DA3FF' }}/>
            <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>5G</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M1 5c1.7-1.7 4-2.7 6-2.7s4.3 1 6 2.7" stroke="#8A93A8" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M3.5 7.5C4.7 6.3 5.8 5.7 7 5.7s2.3.6 3.5 1.8" stroke="#8A93A8" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="7" cy="9.5" r="1" fill="#8A93A8"/>
            </svg>
            <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>iQOO-Home</span>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>82%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
