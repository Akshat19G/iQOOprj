import { useState } from 'react';
import { useApp } from '../context';

const steps = [
  {
    id: 0,
    title: 'Your AI Safety\nCompanion',
    sub: 'Guardian understands situations, not just incidents. Smart protection when you need it most.',
    icon: GuardianRobot,
    accent: '#4DA3FF',
    bg: ['rgba(30,50,100,0.5)', 'rgba(60,20,100,0.3)'],
  },
  {
    id: 1,
    title: 'Activate When\nYou Need It',
    sub: 'Turn Guardian on from Quick Settings whenever you want protection. Your control, always.',
    icon: OnboardToggle,
    accent: '#6C7CFF',
    bg: ['rgba(50,30,120,0.5)', 'rgba(20,50,90,0.3)'],
  },
  {
    id: 2,
    title: 'AI-Powered\nEmergency Detection',
    sub: 'Motion, sound, camera and location work together to understand potential emergencies.',
    icon: OnboardSensors,
    accent: '#00D4AA',
    bg: ['rgba(0,80,70,0.5)', 'rgba(20,40,90,0.3)'],
  },
  {
    id: 3,
    title: 'Privacy\nFirst',
    sub: 'Your sensitive data stays on your device whenever possible. We verify before we act.',
    icon: OnboardPrivacy,
    accent: '#4DA3FF',
    bg: ['rgba(20,40,90,0.5)', 'rgba(50,20,80,0.3)'],
  },
];

function GuardianRobot({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
      {/* ambient glow */}
      <div className="absolute rounded-full animate-pulse-outer"
        style={{ width: 200, height: 200, background: `radial-gradient(circle, ${accent}18 0%, transparent 65%)` }}/>

      <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="headGrad" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#1a2540"/>
            <stop offset="100%" stopColor="#0a0d16"/>
          </radialGradient>
          <radialGradient id="bodyGrad" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#141a2c"/>
            <stop offset="100%" stopColor="#090c15"/>
          </radialGradient>
          <radialGradient id="eyeGrad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor={accent}/>
            <stop offset="100%" stopColor={`${accent}88`}/>
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* ── antenna ── */}
        <rect x="87.5" y="4" width="5" height="26" rx="2.5" fill={`${accent}60`}/>
        {/* antenna orb outer glow */}
        <circle cx="90" cy="4" r="9" fill={accent} opacity="0.18">
          <animate attributeName="r" values="9;13;9" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.18;0.05;0.18" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="90" cy="4" r="7" fill={accent} opacity="0.35"/>
        <circle cx="90" cy="4" r="4.5" fill={accent} filter="url(#glow)">
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="88" cy="2.5" r="1.5" fill="white" opacity="0.85"/>

        {/* ── head (big round square) ── */}
        <rect x="28" y="28" width="124" height="100" rx="36" fill="url(#headGrad)"/>
        <rect x="28" y="28" width="124" height="100" rx="36" fill="none"
          stroke={accent} strokeWidth="1.6" opacity="0.5"/>
        {/* subtle inner rim */}
        <rect x="33" y="33" width="114" height="90" rx="32" fill="none"
          stroke={accent} strokeWidth="0.6" opacity="0.15"/>

        {/* ear bumps */}
        <rect x="14" y="58" width="16" height="32" rx="8"
          fill="#0f1522" stroke={accent} strokeWidth="1.4" opacity="0.7"/>
        <rect x="14" y="68" width="8" height="12" rx="4" fill={accent} opacity="0.2"/>
        <rect x="150" y="58" width="16" height="32" rx="8"
          fill="#0f1522" stroke={accent} strokeWidth="1.4" opacity="0.7"/>
        <rect x="158" y="68" width="8" height="12" rx="4" fill={accent} opacity="0.2"/>

        {/* ── visor / face glass ── */}
        <rect x="40" y="40" width="100" height="68" rx="22"
          fill={`${accent}08`} stroke={accent} strokeWidth="1" opacity="0.7"/>
        {/* glass sheen */}
        <rect x="44" y="43" width="55" height="6" rx="3" fill="white" opacity="0.05"/>

        {/* ── eyes ── */}
        {/* LEFT */}
        <circle cx="67" cy="72" r="16" fill="#060912"/>
        <circle cx="67" cy="72" r="16" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.6"/>
        <circle cx="67" cy="72" r="11" fill="url(#eyeGrad)" opacity="0.9"/>
        <circle cx="67" cy="72" r="6" fill={accent} filter="url(#glow)" opacity="0.85"/>
        {/* pupil */}
        <circle cx="67" cy="72" r="3.5" fill="#080c18"/>
        {/* shine dots */}
        <circle cx="61" cy="66" r="2.8" fill="white" opacity="0.7"/>
        <circle cx="74" cy="69" r="1.2" fill="white" opacity="0.4"/>

        {/* RIGHT */}
        <circle cx="113" cy="72" r="16" fill="#060912"/>
        <circle cx="113" cy="72" r="16" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.6"/>
        <circle cx="113" cy="72" r="11" fill="url(#eyeGrad)" opacity="0.9"/>
        <circle cx="113" cy="72" r="6" fill={accent} filter="url(#glow)" opacity="0.85"/>
        <circle cx="113" cy="72" r="3.5" fill="#080c18"/>
        <circle cx="107" cy="66" r="2.8" fill="white" opacity="0.7"/>
        <circle cx="120" cy="69" r="1.2" fill="white" opacity="0.4"/>

        {/* ── smile bar ── */}
        <rect x="70" y="96" width="40" height="6" rx="3" fill={`${accent}28`} stroke={accent} strokeWidth="0.8" opacity="0.6"/>
        {/* smile LEDs */}
        {[78, 90, 102].map((x, i) => (
          <circle key={i} cx={x} cy="99" r="2.2" fill={accent} opacity="0.8">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin={`${i * 0.3}s`} repeatCount="indefinite"/>
          </circle>
        ))}

        {/* ── neck ── */}
        <rect x="72" y="128" width="36" height="14" rx="6"
          fill="#0d1020" stroke={accent} strokeWidth="1.2" opacity="0.55"/>
        {/* neck segments */}
        {[78, 86, 94].map(x => (
          <rect key={x} x={x} y="131" width="4" height="8" rx="2" fill={accent} opacity="0.15"/>
        ))}

        {/* ── body ── */}
        <rect x="34" y="142" width="112" height="74" rx="28" fill="url(#bodyGrad)"/>
        <rect x="34" y="142" width="112" height="74" rx="28" fill="none"
          stroke={accent} strokeWidth="1.5" opacity="0.4"/>

        {/* chest panel */}
        <rect x="58" y="154" width="64" height="44" rx="14"
          fill={`${accent}06`} stroke={accent} strokeWidth="1" opacity="0.5"/>

        {/* shield icon on chest */}
        <path d="M90 161 L78 166.5 v7 c0 6 5.5 11.5 12 13.5 6.5-2 12-7.5 12-13.5 v-7 Z"
          fill={`${accent}20`} stroke={accent} strokeWidth="1.4"/>
        <path d="M84.5 173.5 l3.5 3.5 7-7"
          stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>

        {/* side vents */}
        {[154, 162, 170].map((y, i) => (
          <rect key={y} x="40" y={y} width="12" height="3.5" rx="1.75"
            fill={accent} opacity={0.15 + i * 0.07}/>
        ))}
        {[154, 162, 170].map((y, i) => (
          <rect key={y} x="128" y={y} width="12" height="3.5" rx="1.75"
            fill={accent} opacity={0.15 + i * 0.07}/>
        ))}

        {/* ── arms ── */}
        <rect x="6" y="146" width="28" height="56" rx="14"
          fill="#0d1020" stroke={accent} strokeWidth="1.4" opacity="0.65"/>
        <circle cx="20" cy="205" r="9" fill="#0d1020" stroke={accent} strokeWidth="1.2" opacity="0.6"/>

        <rect x="146" y="146" width="28" height="56" rx="14"
          fill="#0d1020" stroke={accent} strokeWidth="1.4" opacity="0.65"/>
        <circle cx="160" cy="205" r="9" fill="#0d1020" stroke={accent} strokeWidth="1.2" opacity="0.6"/>

        {/* ground shadow */}
        <ellipse cx="90" cy="218" rx="52" ry="7" fill={accent} opacity="0.08"/>
      </svg>
    </div>
  );
}

function OnboardToggle({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <div className="absolute rounded-full" style={{ width: 160, height: 160, background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)` }}/>
      <div className="rounded-3xl flex items-center justify-center" style={{ width: 120, height: 68, background: `linear-gradient(135deg, ${accent}25, ${accent}10)`, border: `2px solid ${accent}50` }}>
        <div className="rounded-2xl flex items-center" style={{ width: 100, height: 44, background: 'rgba(10,12,20,0.8)', padding: '4px 4px' }}>
          <div className="rounded-xl ml-auto" style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, boxShadow: `0 0 12px ${accent}80` }}/>
        </div>
      </div>
      <div className="absolute bottom-8 right-10 text-xs font-semibold" style={{ fontFamily: 'var(--font-mono)', color: accent }}>ON</div>
    </div>
  );
}

function OnboardSensors({ accent }: { accent: string }) {
  const sensors = ['Motion', 'Audio', 'Camera', 'Location'];
  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <div className="absolute rounded-full" style={{ width: 160, height: 160, background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)` }}/>
      <div className="flex flex-col gap-2">
        {sensors.map((s, i) => (
          <div key={s} className="flex items-center gap-2 rounded-full px-3 py-1.5"
            style={{ animation: `slide-up 0.42s ease-out ${i * 0.1}s both`, background: `${accent}15`, border: `1px solid ${accent}35` }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: accent, animation: `blink-dot 1.4s ease-in-out ${i * 0.2}s infinite` }}/>
            <span className="text-xs font-medium" style={{ color: accent, fontFamily: 'var(--font-body)' }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function OnboardPrivacy({ accent }: { accent: string }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <div className="absolute rounded-full" style={{ width: 160, height: 160, background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)` }}/>
      <div className="relative flex items-center justify-center rounded-full" style={{ width: 100, height: 100, background: `linear-gradient(135deg, ${accent}20, ${accent}08)`, border: `2px solid ${accent}45` }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          <rect x="8" y="20" width="28" height="20" rx="5" fill={`${accent}25`} stroke={accent} strokeWidth="2"/>
          <path d="M14 20v-7a8 8 0 0 1 16 0v7" stroke={accent} strokeWidth="2" strokeLinecap="round"/>
          <circle cx="22" cy="30" r="3" fill={accent}/>
        </svg>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium"
        style={{ background: `${accent}18`, border: `1px solid ${accent}35`, color: accent, fontFamily: 'var(--font-mono)' }}>
        on-device
      </div>
    </div>
  );
}

export default function Onboarding() {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="flex flex-col h-full" style={{ background: `linear-gradient(160deg, ${current.bg[0]} 0%, ${current.bg[1]} 50%, transparent 100%)`, minHeight: 700 }}>
      {/* Skip */}
      <div className="flex justify-end px-6 pt-4">
        <button onClick={() => navigate('home')} className="text-sm font-medium px-3 py-1.5 rounded-xl"
          style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Skip
        </button>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center animate-fade-in" key={`icon-${step}`}>
        <current.icon accent={current.accent} />
      </div>

      {/* Content */}
      <div className="px-8 pb-10 animate-slide-up" key={`content-${step}`}>
        <h1 className="text-3xl font-bold mb-3 leading-tight whitespace-pre-line font-display"
          style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.02em' }}>
          {current.title}
        </h1>
        <p className="text-[15px] leading-relaxed mb-8"
          style={{ color: '#8A93A8', fontFamily: 'var(--font-body)' }}>
          {current.sub}
        </p>

        {/* Dots */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((_, i) => (
            <button key={i} onClick={() => setStep(i)}>
              <div className="rounded-full transition-all duration-300"
                style={{
                  width: i === step ? 24 : 8,
                  height: 8,
                  background: i === step ? current.accent : 'rgba(255,255,255,0.12)',
                }}/>
            </button>
          ))}
        </div>

        {/* CTA */}
        {step < 3 ? (
          <div className="flex gap-3">
            <button onClick={() => setStep(s => Math.min(s + 1, 3))}
              className="flex-1 py-4 rounded-2xl text-base font-semibold transition-all active:scale-95"
              style={{ background: `linear-gradient(135deg, ${current.accent}, ${current.accent}cc)`, color: '#fff', fontFamily: 'var(--font-display)', boxShadow: `0 8px 24px ${current.accent}40` }}>
              Continue
            </button>
          </div>
        ) : (
          <button onClick={() => navigate('home')}
            className="w-full py-4 rounded-2xl text-base font-semibold transition-all active:scale-95"
            style={{ background: `linear-gradient(135deg, #4DA3FF, #6C7CFF)`, color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 8px 24px rgba(77,163,255,0.4)' }}>
            Get Started
          </button>
        )}
      </div>
    </div>
  );
}
