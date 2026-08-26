import { createContext, useContext } from 'react';
import type { AppContextType } from './types';

export const AppContext = createContext<AppContextType>({
  screen: 'splash',
  navigate: () => {},
  guardianActive: false,
  setGuardianActive: () => {},
  emergencyActive: false,
  setEmergencyActive: () => {},
  showToast: () => {},
});

export const useApp = () => useContext(AppContext);
