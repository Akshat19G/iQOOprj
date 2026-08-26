export type Screen =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'guardian-active'
  | 'quick-settings'
  | 'safety-session'
  | 'multi-signal-detection'
  | 'context-verification'
  | 'suspicious-event'
  | 'ai-verification'
  | 'emergency-confirmation'
  | 'emergency-dashboard'
  | 'emergency-brief'
  | 'ai-voice-agent'
  | 'smart-location'
  | 'family-guardian'
  | 'privacy-center'
  | 'evidence-vault'
  | 'offline-mode'
  | 'history'
  | 'settings'
  | 'accessibility';

export type DesktopScreen =
  | 'home'
  | 'guardian-active'
  | 'safety-session'
  | 'family-guardian'
  | 'history'
  | 'privacy-center'
  | 'settings';

export interface AppContextType {
  screen: Screen;
  navigate: (s: Screen) => void;
  guardianActive: boolean;
  setGuardianActive: (v: boolean) => void;
  emergencyActive: boolean;
  setEmergencyActive: (v: boolean) => void;
  showToast: (msg: string) => void;
}
