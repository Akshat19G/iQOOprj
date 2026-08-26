import { useState } from 'react';
import { useApp } from '../context';
import type { DesktopScreen } from '../types';
import DesktopHome from './screens/DesktopHome';
import DesktopGuardianActive from './screens/DesktopGuardianActive';
import DesktopSafetySession from './screens/DesktopSafetySession';
import DesktopFamilyGuardian from './screens/DesktopFamilyGuardian';
import DesktopHistory from './screens/DesktopHistory';
import DesktopPrivacyCenter from './screens/DesktopPrivacyCenter';
import DesktopSettings from './screens/DesktopSettings';

const NAV = [
  { id: 'home' as DesktopScreen, label: 'Home', icon: HomeIcon },
  { id: 'guardian-active' as DesktopScreen, label: 'Guardian', icon: ShieldIcon },
  { id: 'safety-session' as DesktopScreen, label: 'Sessions', icon: ClockIcon },
  { id: 'family-guardian' as DesktopScreen, label: 'Family', icon: UsersIcon },
  { id: 'history' as DesktopScreen, label: 'History', icon: HistoryIcon },
  { id: 'privacy-center' as DesktopScreen, label: 'Privacy', icon: LockIcon },
  { id: 'settings' as DesktopScreen, label: 'Settings', icon: SettingsIcon },
];

function HomeIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 12L12 3l9 9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function ShieldIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2L3 7v6c0 5 4 9.5 9 11 5-1.5 9-6 9-11V7L12 2z" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" fill={active ? 'rgba(77,163,255,0.15)' : 'none'}/></svg>;
}
function ClockIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/><path d="M12 7v5l3 3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function UsersIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="7" r="3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/><circle cx="17" cy="8" r="2.5" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/><path d="M17 13c1.7.5 3 2 3 4" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function HistoryIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 1-9 9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/><path d="M3 3v6h6" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 8v4l2.5 2.5" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function LockIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="6" y="11" width="12" height="11" rx="2" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/><path d="M9 11V7a3 3 0 0 1 6 0v4" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}
function SettingsIcon({ active }: { active: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/></svg>;
}

function renderDesktopScreen(screen: DesktopScreen, navigate: (s: DesktopScreen) => void) {
  switch (screen) {
    case 'home': return <DesktopHome navigate={navigate} />;
    case 'guardian-active': return <DesktopGuardianActive navigate={navigate} />;
    case 'safety-session': return <DesktopSafetySession navigate={navigate} />;
    case 'family-guardian': return <DesktopFamilyGuardian navigate={navigate} />;
    case 'history': return <DesktopHistory navigate={navigate} />;
    case 'privacy-center': return <DesktopPrivacyCenter navigate={navigate} />;
    case 'settings': return <DesktopSettings navigate={navigate} />;
    default: return <DesktopHome navigate={navigate} />;
  }
}

export default function DesktopApp() {
  const { guardianActive, setGuardianActive, showToast, emergencyActive } = useApp();
  const [screen, setScreen] = useState<DesktopScreen>('home');

  const navigate = (s: DesktopScreen) => setScreen(s);

  const handleGuardianToggle = () => {
    const next = !guardianActive;
    setGuardianActive(next);
    if (next) navigate('guardian-active');
    else navigate('home');
  };

  return (
    <div className="flex h-full" style={{ background: '#0A0C12', color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>
      {/* Sidebar */}
      <div className="flex flex-col shrink-0" style={{ width: 220, background: '#070809', borderRight: '1px solid rgba(255,255,255,0.06)', height: '100%' }}>
        {/* Logo */}
        <div className="px-5 py-5 flex items-center gap-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(77,163,255,0.15)', border: '1px solid rgba(77,163,255,0.3)' }}>
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
              <path d="M8 1L1 4.5v6c0 4 3 7.5 7 8.5 4-1 7-4.5 7-8.5v-6L8 1z" fill="rgba(77,163,255,0.25)" stroke="#4DA3FF" strokeWidth="1.5"/>
              <path d="M5 9l2 2 4-4" stroke="#4DA3FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-widest" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>iQOO</p>
            <p className="text-sm font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>Guardian Web</p>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
          {NAV.map(({ id, label, icon: Icon }) => {
            const active = screen === id;
            const isEmergencyNav = id === 'family-guardian' && emergencyActive;
            return (
              <button key={id} onClick={() => navigate(id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all"
                style={{
                  background: active ? 'rgba(77,163,255,0.12)' : 'transparent',
                  border: active ? '1px solid rgba(77,163,255,0.2)' : '1px solid transparent',
                }}>
                <Icon active={active} />
                <span className="text-sm font-medium" style={{ color: active ? '#4DA3FF' : '#8A93A8', fontFamily: 'var(--font-body)' }}>
                  {label}
                </span>
                {isEmergencyNav && (
                  <div className="ml-auto w-2 h-2 rounded-full animate-blink" style={{ background: '#FF4444' }}/>
                )}
              </button>
            );
          })}
        </nav>

        {/* Guardian status toggle */}
        <div className="px-3 pb-4">
          <div className="px-4 py-3 rounded-2xl" style={{ background: guardianActive ? 'rgba(77,163,255,0.1)' : 'rgba(255,255,255,0.04)', border: `1px solid ${guardianActive ? 'rgba(77,163,255,0.25)' : 'rgba(255,255,255,0.07)'}` }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: guardianActive ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-mono)' }}>
                {guardianActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
              <button onClick={handleGuardianToggle}
                className="relative rounded-full transition-all"
                style={{ width: 36, height: 20, background: guardianActive ? '#4DA3FF' : 'rgba(255,255,255,0.1)', boxShadow: guardianActive ? '0 0 8px rgba(77,163,255,0.4)' : 'none' }}>
                <div className="absolute top-0.5 rounded-full transition-all"
                  style={{ width: 16, height: 16, background: '#fff', left: guardianActive ? 18 : 2 }}/>
              </button>
            </div>
            <p className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
              {guardianActive ? 'Monitoring · Battery LOW' : 'Click to enable'}
            </p>
          </div>
        </div>

        {/* User */}
        <div className="px-4 py-3 flex items-center gap-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs"
            style={{ background: 'rgba(77,163,255,0.2)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>A</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>Aryan Mehta</p>
            <p className="text-[10px]" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>iQOO 13</p>
          </div>
          <div className="w-2 h-2 rounded-full" style={{ background: '#00D4AA', flexShrink: 0 }}/>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto" key={screen}>
        {renderDesktopScreen(screen, navigate)}
      </div>
    </div>
  );
}
