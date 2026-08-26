import { useApp } from '../context';

function MapSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 390 340" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background grid */}
      <rect width="390" height="340" fill="#0A0D16"/>
      {/* Grid lines */}
      {[40,80,120,160,200,240,280,320].map(y => (
        <line key={`h${y}`} x1="0" y1={y} x2="390" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      {[50,100,150,200,250,300,350].map(x => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="340" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      ))}
      {/* Roads */}
      <path d="M0 170 Q100 140 195 165 Q290 190 390 155" stroke="rgba(255,255,255,0.1)" strokeWidth="14" strokeLinecap="round"/>
      <path d="M0 170 Q100 140 195 165 Q290 190 390 155" stroke="rgba(255,255,255,0.06)" strokeWidth="16" strokeLinecap="round"/>
      <path d="M195 0 Q210 80 195 165 Q180 240 200 340" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round"/>
      <path d="M0 80 Q80 90 130 130 Q160 150 195 165" stroke="rgba(255,255,255,0.07)" strokeWidth="8" strokeLinecap="round"/>
      <path d="M390 240 Q300 230 250 200 Q225 185 195 165" stroke="rgba(255,255,255,0.07)" strokeWidth="8" strokeLinecap="round"/>
      <path d="M50 340 Q120 280 195 165" stroke="rgba(255,255,255,0.05)" strokeWidth="6" strokeLinecap="round"/>
      <path d="M340 0 Q320 80 280 140 Q240 200 195 165" stroke="rgba(255,255,255,0.05)" strokeWidth="6" strokeLinecap="round"/>

      {/* Route line (user -> hospital) */}
      <path d="M195 165 Q220 200 265 215 Q295 222 310 218"
        stroke="#4DA3FF" strokeWidth="3" strokeDasharray="8 4" strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 6px rgba(77,163,255,0.5))' }}/>
      {/* Route line (user -> police) */}
      <path d="M195 165 Q175 200 160 230 Q150 250 148 265"
        stroke="#6C7CFF" strokeWidth="2.5" strokeDasharray="7 4" strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 4px rgba(108,124,255,0.4))' }}/>

      {/* Distance label - hospital */}
      <rect x="225" y="185" width="58" height="18" rx="9" fill="rgba(77,163,255,0.2)" stroke="rgba(77,163,255,0.4)" strokeWidth="1"/>
      <text x="254" y="197" textAnchor="middle" fill="#4DA3FF" fontSize="9" fontFamily="monospace" fontWeight="600">1.2 km</text>

      {/* Distance label - police */}
      <rect x="134" y="217" width="58" height="18" rx="9" fill="rgba(108,124,255,0.2)" stroke="rgba(108,124,255,0.4)" strokeWidth="1"/>
      <text x="163" y="229" textAnchor="middle" fill="#6C7CFF" fontSize="9" fontFamily="monospace" fontWeight="600">1.8 km</text>

      {/* User location pin */}
      <circle cx="195" cy="165" r="18" fill="rgba(77,163,255,0.12)" stroke="rgba(77,163,255,0.3)" strokeWidth="1"/>
      <circle cx="195" cy="165" r="10" fill="rgba(77,163,255,0.3)" stroke="#4DA3FF" strokeWidth="2"
        style={{ filter: 'drop-shadow(0 0 8px rgba(77,163,255,0.8))' }}/>
      <circle cx="195" cy="165" r="4" fill="#4DA3FF"/>
      <text x="195" y="148" textAnchor="middle" fill="#4DA3FF" fontSize="9" fontFamily="monospace" fontWeight="700">YOU</text>

      {/* Hospital pin */}
      <circle cx="310" cy="218" r="14" fill="rgba(0,212,170,0.15)" stroke="rgba(0,212,170,0.4)" strokeWidth="1"/>
      <circle cx="310" cy="218" r="8" fill="rgba(0,212,170,0.3)" stroke="#00D4AA" strokeWidth="1.5"
        style={{ filter: 'drop-shadow(0 0 6px rgba(0,212,170,0.6))' }}/>
      <text x="310" y="222" textAnchor="middle" fill="#00D4AA" fontSize="10" fontWeight="bold">+</text>
      <text x="310" y="206" textAnchor="middle" fill="#00D4AA" fontSize="8" fontFamily="monospace" fontWeight="700">🏥</text>

      {/* Police pin */}
      <circle cx="148" cy="265" r="14" fill="rgba(108,124,255,0.15)" stroke="rgba(108,124,255,0.4)" strokeWidth="1"/>
      <circle cx="148" cy="265" r="8" fill="rgba(108,124,255,0.3)" stroke="#6C7CFF" strokeWidth="1.5"
        style={{ filter: 'drop-shadow(0 0 6px rgba(108,124,255,0.6))' }}/>
      <text x="148" y="270" textAnchor="middle" fill="#6C7CFF" fontSize="9" fontFamily="sans-serif">🚓</text>

      {/* Pulsing ring on user */}
      <circle cx="195" cy="165" r="22" fill="none" stroke="rgba(77,163,255,0.2)" strokeWidth="1.5"
        style={{ animation: 'pulse-ring 2s ease-in-out infinite' }}/>
    </svg>
  );
}

export default function SmartLocation() {
  const { navigate } = useApp();

  return (
    <div className="flex flex-col screen-enter" style={{ minHeight: '100%' }}>
      {/* Header */}
      <div className="px-5 pt-3 pb-3 flex items-center gap-3"
        style={{ position: 'absolute', top: 32, left: 0, right: 0, zIndex: 10 }}>
        <button onClick={() => navigate('emergency-dashboard')}
          className="w-9 h-9 rounded-full flex items-center justify-center glass"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="flex-1 px-4 py-2 rounded-2xl glass flex items-center gap-2">
          <div className="w-2 h-2 rounded-full animate-blink" style={{ background: '#FF4444' }}/>
          <span className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Smart Location</span>
        </div>
      </div>

      {/* Map */}
      <div style={{ height: 340, position: 'relative', overflow: 'hidden' }}>
        <MapSVG/>
        {/* Gradient overlay at bottom */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(to top, #0C0E14, transparent)' }}/>
      </div>

      {/* Facility cards */}
      <div className="px-4 pt-2 flex flex-col gap-3">
        {/* Hospital */}
        <div className="px-4 py-4 rounded-2xl flex items-center gap-4"
          style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(0,212,170,0.15)' }}>🏥</div>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Manipal Hospital</p>
            <p className="text-xs" style={{ color: '#00D4AA', fontFamily: 'var(--font-mono)' }}>1.2 km · Emergency dept. open</p>
          </div>
          <button className="px-3 py-1.5 rounded-xl text-xs font-semibold"
            style={{ background: 'rgba(0,212,170,0.2)', border: '1px solid rgba(0,212,170,0.4)', color: '#00D4AA', fontFamily: 'var(--font-display)' }}>
            Directions
          </button>
        </div>

        {/* Police */}
        <div className="px-4 py-4 rounded-2xl flex items-center gap-4"
          style={{ background: 'rgba(108,124,255,0.08)', border: '1px solid rgba(108,124,255,0.2)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: 'rgba(108,124,255,0.15)' }}>🚓</div>
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-display)' }}>Police Station</p>
            <p className="text-xs" style={{ color: '#6C7CFF', fontFamily: 'var(--font-mono)' }}>1.8 km · 24/7 active</p>
          </div>
          <button className="px-3 py-1.5 rounded-xl text-xs font-semibold"
            style={{ background: 'rgba(108,124,255,0.2)', border: '1px solid rgba(108,124,255,0.4)', color: '#6C7CFF', fontFamily: 'var(--font-display)' }}>
            Directions
          </button>
        </div>
      </div>

      <div className="px-4 mt-3">
        <button onClick={() => navigate('emergency-dashboard')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          Back to Emergency Dashboard
        </button>
      </div>
    </div>
  );
}
