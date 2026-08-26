import { useState, useEffect } from 'react';
import { AppContext } from './context';
import type { Screen } from './types';
import SplashScreen from './screens/SplashScreen';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import GuardianActive from './screens/GuardianActive';
import QuickSettings from './screens/QuickSettings';
import SafetySession from './screens/SafetySession';
import MultiSignalDetection from './screens/MultiSignalDetection';
import ContextVerification from './screens/ContextVerification';
import SuspiciousEvent from './screens/SuspiciousEvent';
import AIVerification from './screens/AIVerification';
import EmergencyConfirmation from './screens/EmergencyConfirmation';
import EmergencyDashboard from './screens/EmergencyDashboard';
import EmergencyBrief from './screens/EmergencyBrief';
import AIVoiceAgent from './screens/AIVoiceAgent';
import SmartLocation from './screens/SmartLocation';
import FamilyGuardian from './screens/FamilyGuardian';
import PrivacyCenter from './screens/PrivacyCenter';
import EvidenceVault from './screens/EvidenceVault';
import OfflineMode from './screens/OfflineMode';
import History from './screens/History';
import SettingsScreen from './screens/SettingsScreen';
import Accessibility from './screens/Accessibility';
import DesktopApp from './desktop/DesktopApp';

type ViewMode = 'mobile' | 'desktop';

const NAV_SCREENS: Screen[] = ['home', 'safety-session', 'family-guardian', 'history', 'settings'];

const NAV_ITEMS = [
  { id: 'home' as Screen, label: 'Home', icon: ShieldNav },
  { id: 'safety-session' as Screen, label: 'Sessions', icon: SessionNav },
  { id: 'family-guardian' as Screen, label: 'Family', icon: FamilyNav },
  { id: 'history' as Screen, label: 'History', icon: HistoryNav },
  { id: 'settings' as Screen, label: 'Settings', icon: SettingsNav },
];

function ShieldNav({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 2L3 7v6c0 5 4 9.5 9 11 5-1.5 9-6 9-11V7L12 2z"
        stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"
        fill={active ? 'rgba(77,163,255,0.15)' : 'none'} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function SessionNav({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/>
      <path d="M12 7v5l3 3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
function FamilyNav({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/>
      <circle cx="17" cy="8" r="2.5" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/>
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M17 13c1.7.5 3 2 3 4" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
function HistoryNav({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 1-9 9" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M3 3v6h6" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 8v4l2.5 2.5" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}
function SettingsNav({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8"/>
      <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"
        stroke={active ? '#4DA3FF' : '#4A5268'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

function BottomNav({ current, onNavigate }: { current: Screen; onNavigate: (s: Screen) => void }) {
  return (
    <div style={{ background: 'rgba(10,12,18,0.97)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      className="flex items-center justify-around px-2 pt-3 pb-5">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const active = current === id;
        return (
          <button key={id} onClick={() => onNavigate(id)}
            className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl"
            style={{ minWidth: 52 }}>
            <Icon active={active} />
            <span className="text-[10px] font-medium tracking-wide"
              style={{ color: active ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-body)' }}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function StatusBar({ emergency = false }: { emergency?: boolean }) {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1">
      <span className="text-[13px] font-semibold"
        style={{ fontFamily: 'var(--font-display)', color: emergency ? '#FF4444' : '#EEF1F7' }}>9:42</span>
      <div className="flex items-center gap-2">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <rect x="0" y="6" width="3" height="6" rx="0.5" fill={emergency ? '#FF4444' : '#8A93A8'}/>
          <rect x="4.5" y="4" width="3" height="8" rx="0.5" fill={emergency ? '#FF4444' : '#8A93A8'}/>
          <rect x="9" y="1.5" width="3" height="10.5" rx="0.5" fill={emergency ? '#FF4444' : '#EEF1F7'}/>
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" fill={emergency ? '#FF4444' : '#EEF1F7'}/>
        </svg>
        <span className="text-[11px]" style={{ fontFamily: 'var(--font-mono)', color: emergency ? '#FF4444' : '#8A93A8' }}>5G</span>
        <div style={{ width: 22, height: 11, border: `1.5px solid ${emergency ? '#FF4444' : '#8A93A8'}`, borderRadius: 3, padding: 1, display: 'flex' }}>
          <div style={{ width: '82%', borderRadius: 1, background: emergency ? '#FF4444' : '#4DA3FF' }}/>
        </div>
        <span className="text-[10px]" style={{ fontFamily: 'var(--font-mono)', color: emergency ? '#FF4444' : '#8A93A8' }}>82%</span>
      </div>
    </div>
  );
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="absolute bottom-24 left-4 right-4 z-50 animate-toast">
      <div className="glass rounded-2xl px-4 py-3 flex items-center gap-3"
        style={{ border: '1px solid rgba(77,163,255,0.25)' }}>
        <div className="w-2 h-2 rounded-full" style={{ background: '#4DA3FF' }}/>
        <span className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{message}</span>
      </div>
    </div>
  );
}

const DEMO_SCENARIOS = [
  { id: 'A', label: 'False Alarm', sub: 'Detection → "I\'m Okay" → resolved', color: '#00D4AA', screen: 'suspicious-event' as Screen },
  { id: 'B', label: 'Real Emergency', sub: 'Full escalation → Emergency Mode', color: '#FF4444', screen: 'multi-signal-detection' as Screen },
  { id: 'C', label: 'No Internet', sub: 'Offline emergency mode', color: '#FFA726', screen: 'offline-mode' as Screen },
  { id: 'D', label: 'Safety Session', sub: 'Session setup and completion', color: '#4DA3FF', screen: 'safety-session' as Screen },
];

function DemoPanel({ onNavigate, onClose }: { onNavigate: (s: Screen) => void; onClose: () => void }) {
  return (
    <div className="rounded-2xl overflow-hidden animate-slide-up"
      style={{ width: 220, background: 'rgba(15,18,28,0.98)', border: '1px solid rgba(77,163,255,0.2)', backdropFilter: 'blur(20px)', boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}>
      <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-xs font-bold tracking-widest" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>DEMO MODE</p>
        <p className="text-[11px] mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Jump to a scenario</p>
      </div>
      <div className="p-2 flex flex-col gap-1">
        {DEMO_SCENARIOS.map(s => (
          <button key={s.id} onClick={() => { onNavigate(s.screen); onClose(); }}
            className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-all active:scale-95"
            style={{ background: `${s.color}0D` }}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0"
              style={{ background: `${s.color}20`, color: s.color, fontFamily: 'var(--font-mono)' }}>
              {s.id}
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>{s.label}</p>
              <p className="text-[10px]" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{s.sub}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="px-4 py-2" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <button onClick={onClose} className="w-full text-center text-xs py-1.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Close
        </button>
      </div>
    </div>
  );
}

function renderMobileScreen(screen: Screen) {
  switch (screen) {
    case 'splash': return <SplashScreen />;
    case 'onboarding': return <Onboarding />;
    case 'home': return <Home />;
    case 'guardian-active': return <GuardianActive />;
    case 'quick-settings': return <QuickSettings />;
    case 'safety-session': return <SafetySession />;
    case 'multi-signal-detection': return <MultiSignalDetection />;
    case 'context-verification': return <ContextVerification />;
    case 'suspicious-event': return <SuspiciousEvent />;
    case 'ai-verification': return <AIVerification />;
    case 'emergency-confirmation': return <EmergencyConfirmation />;
    case 'emergency-dashboard': return <EmergencyDashboard />;
    case 'emergency-brief': return <EmergencyBrief />;
    case 'ai-voice-agent': return <AIVoiceAgent />;
    case 'smart-location': return <SmartLocation />;
    case 'family-guardian': return <FamilyGuardian />;
    case 'privacy-center': return <PrivacyCenter />;
    case 'evidence-vault': return <EvidenceVault />;
    case 'offline-mode': return <OfflineMode />;
    case 'history': return <History />;
    case 'settings': return <SettingsScreen />;
    case 'accessibility': return <Accessibility />;
    default: return <Home />;
  }
}

const EMERGENCY_SCREENS: Screen[] = ['emergency-confirmation','emergency-dashboard','emergency-brief','ai-voice-agent','suspicious-event','ai-verification','multi-signal-detection','context-verification'];
const NO_NAV_SCREENS: Screen[] = [...EMERGENCY_SCREENS, 'splash', 'onboarding', 'quick-settings', 'evidence-vault', 'offline-mode', 'accessibility', 'privacy-center'];

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('mobile');
  const [screen, setScreen] = useState<Screen>('splash');
  const [guardianActive, setGuardianActiveState] = useState(false);
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [demoOpen, setDemoOpen] = useState(false);

  const navigate = (s: Screen) => setScreen(s);

  const setGuardianActive = (v: boolean) => {
    setGuardianActiveState(v);
    if (v) showToast('Guardian activated');
  };

  const showToast = (msg: string) => setToast(msg);

  const isEmergency = EMERGENCY_SCREENS.includes(screen);
  const showNav = !NO_NAV_SCREENS.includes(screen);

  const contextValue = { screen, navigate, guardianActive, setGuardianActive, emergencyActive, setEmergencyActive, showToast };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="w-full h-screen flex flex-col items-center justify-center"
        style={{ background: 'radial-gradient(ellipse at 25% 15%, rgba(20,35,80,0.5) 0%, #030405 65%)' }}>

        {/* View mode toggle */}
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex gap-1 p-1 rounded-xl"
          style={{ background: 'rgba(15,18,28,0.95)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
          {(['mobile', 'desktop'] as ViewMode[]).map(m => (
            <button key={m} onClick={() => setViewMode(m)}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
              style={{
                background: viewMode === m ? 'rgba(77,163,255,0.2)' : 'transparent',
                color: viewMode === m ? '#4DA3FF' : '#4A5268',
                border: viewMode === m ? '1px solid rgba(77,163,255,0.35)' : '1px solid transparent',
                fontFamily: 'var(--font-display)',
              }}>
              {m === 'mobile' ? '📱 Mobile' : '🖥️ Desktop'}
            </button>
          ))}
        </div>

        {viewMode === 'mobile' ? (
          <>
            {/* Phone frame */}
            <div className="relative flex flex-col overflow-hidden"
              style={{
                width: 390, height: 844, background: '#0C0E14',
                borderRadius: 44,
                boxShadow: '0 0 0 8px #181e2e, 0 32px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.04)',
              }}>
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50"
                style={{ width: 120, height: 28, background: '#070809', borderRadius: '0 0 18px 18px' }}/>

              <StatusBar emergency={isEmergency} />

              <div className="flex-1 overflow-y-auto overflow-x-hidden" key={screen}>
                {renderMobileScreen(screen)}
              </div>

              {showNav && <BottomNav current={screen} onNavigate={navigate} />}
              {toast && <Toast message={toast} onDone={() => setToast(null)} />}
            </div>

            {/* Demo mode panel — positioned beside the phone */}
            <div className="fixed right-6 bottom-8 z-50 flex flex-col items-end gap-3">
              {demoOpen && <DemoPanel onNavigate={navigate} onClose={() => setDemoOpen(false)} />}
              <button onClick={() => setDemoOpen(o => !o)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-xs transition-all active:scale-95"
                style={{
                  background: demoOpen ? 'rgba(77,163,255,0.2)' : 'rgba(15,18,28,0.95)',
                  border: `1px solid ${demoOpen ? 'rgba(77,163,255,0.4)' : 'rgba(255,255,255,0.1)'}`,
                  color: demoOpen ? '#4DA3FF' : '#8A93A8',
                  fontFamily: 'var(--font-display)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
                }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <polygon points="5,3 19,12 5,21" fill="currentColor"/>
                </svg>
                Demo Mode
              </button>
            </div>
          </>
        ) : (
          <div className="w-full h-full pt-12">
            <DesktopApp />
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}
