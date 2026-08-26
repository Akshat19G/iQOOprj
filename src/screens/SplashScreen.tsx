import { useEffect } from 'react';
import { useApp } from '../context';

export default function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const t = setTimeout(() => navigate('onboarding'), 2600);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center" style={{ minHeight: '100%', background: 'linear-gradient(160deg, rgba(15,28,70,0.7) 0%, #0C0E14 55%)' }}>
      {/* Outer ring */}
      <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
        <div className="absolute rounded-full animate-pulse-outer"
          style={{ width: 196, height: 196, border: '1px solid rgba(77,163,255,0.15)' }}/>
        <div className="absolute rounded-full animate-pulse-ring"
          style={{ width: 162, height: 162, border: '1.5px solid rgba(77,163,255,0.3)', background: 'radial-gradient(circle, rgba(77,163,255,0.07) 0%, transparent 70%)' }}/>

        {/* Shield */}
        <div className="relative flex items-center justify-center rounded-full animate-fade-in"
          style={{ width: 112, height: 112, background: 'linear-gradient(145deg, rgba(25,50,110,0.95), rgba(15,28,65,0.95))', border: '2px solid rgba(77,163,255,0.5)', boxShadow: '0 0 40px rgba(77,163,255,0.25), inset 0 0 28px rgba(77,163,255,0.08)' }}>
          <svg width="52" height="58" viewBox="0 0 52 58" fill="none">
            <path d="M26 2L2 13v19c0 13.5 10.5 26 24 30C39.5 58 50 45.5 50 32V13L26 2z"
              fill="rgba(77,163,255,0.22)" stroke="#4DA3FF" strokeWidth="2.5"/>
            <path d="M17 29l6.5 6.5 12-12" stroke="#4DA3FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Wordmark */}
      <div className="mt-8 flex flex-col items-center animate-slide-up delay-200">
        <p className="text-xs font-semibold tracking-[0.25em] mb-2" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>iQOO</p>
        <h1 className="text-4xl font-bold tracking-tight shimmer-text" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
          Guardian
        </h1>
        <p className="mt-3 text-sm text-center" style={{ color: '#4A5268', fontFamily: 'var(--font-body)', maxWidth: 220 }}>
          AI-powered safety for your phone
        </p>
      </div>

      {/* Loading dots */}
      <div className="flex gap-2 mt-12 animate-fade-in delay-500">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#4DA3FF', animation: `blink-dot 1.4s ease-in-out ${i * 0.25}s infinite`, opacity: 0.5 }}/>
        ))}
      </div>
    </div>
  );
}
