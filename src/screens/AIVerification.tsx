import { useState, useEffect } from 'react';
import { useApp } from '../context';

type MsgRole = 'guardian' | 'user';
interface Msg { role: MsgRole; text: string; ts: string; }

const INIT_MSGS: Msg[] = [
  { role: 'guardian', text: 'I detected a possible emergency. Are you okay?', ts: '9:42 PM' },
];

const FOLLOW_UPS = [
  'Are you conscious?',
  'Can you move?',
  'Are you injured?',
  'Is anyone with you?',
];

const quickReplies0 = ["I'm okay", "I need help", "I can't move", "No response"];
const quickReplies1 = ['Yes', 'No', "I'm not sure"];

function WaveformBars({ active }: { active: boolean }) {
  const bars = [4, 8, 5, 10, 7, 3, 9, 6, 8, 4];
  return (
    <div className="flex items-end gap-0.5" style={{ height: 18 }}>
      {bars.map((h, i) => (
        <div key={i} className="rounded-full" style={{
          width: 3, height: active ? h : 3,
          background: '#4DA3FF',
          transition: 'height 0.3s ease',
          animation: active ? `wave-bar ${0.7 + i * 0.05}s ease-in-out ${i * 0.06}s infinite` : 'none',
          transformOrigin: 'bottom',
        }}/>
      ))}
    </div>
  );
}

function ChatBubble({ msg }: { msg: Msg }) {
  const isGuardian = msg.role === 'guardian';
  return (
    <div className={`flex ${isGuardian ? 'justify-start' : 'justify-end'} animate-slide-up`}>
      <div style={{ maxWidth: '78%' }}>
        {isGuardian && (
          <div className="flex items-center gap-1.5 mb-1 ml-1">
            <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: 'rgba(77,163,255,0.2)' }}>
              <svg width="8" height="9" viewBox="0 0 8 9" fill="none">
                <path d="M4 0.5L0.5 2.5v3c0 2 1.5 3.8 3.5 4.5 2-0.7 3.5-2.5 3.5-4.5v-3L4 0.5z" fill="#4DA3FF"/>
              </svg>
            </div>
            <span className="text-[10px] font-semibold" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>GUARDIAN AI</span>
          </div>
        )}
        <div className="px-4 py-3 rounded-2xl"
          style={{
            background: isGuardian ? 'rgba(77,163,255,0.12)' : 'rgba(255,255,255,0.08)',
            border: `1px solid ${isGuardian ? 'rgba(77,163,255,0.25)' : 'rgba(255,255,255,0.1)'}`,
            borderRadius: isGuardian ? '4px 18px 18px 18px' : '18px 4px 18px 18px',
          }}>
          <p className="text-sm leading-relaxed" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>
            {msg.text}
          </p>
        </div>
        <p className="text-[10px] mt-1 px-1" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)', textAlign: isGuardian ? 'left' : 'right' }}>
          {msg.ts}
        </p>
      </div>
    </div>
  );
}

export default function AIVerification() {
  const { navigate } = useApp();
  const [messages, setMessages] = useState<Msg[]>(INIT_MSGS);
  const [phase, setPhase] = useState(0); // 0 = initial, 1-4 = follow-ups, 5 = escalating
  const [listening, setListening] = useState(true);

  useEffect(() => {
    if (phase >= 1 && phase <= 4) {
      const t = setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'guardian',
          text: FOLLOW_UPS[phase - 1],
          ts: '9:42 PM',
        }]);
      }, 600);
      return () => clearTimeout(t);
    }
    if (phase === 5) {
      const t = setTimeout(() => navigate('emergency-confirmation'), 1500);
      return () => clearTimeout(t);
    }
  }, [phase, navigate]);

  const handleReply = (text: string) => {
    setListening(false);
    const userMsg: Msg = { role: 'user', text, ts: '9:42 PM' };
    setMessages(prev => [...prev, userMsg]);

    if (phase === 0) {
      if (text === "I'm okay") {
        setTimeout(() => navigate('home'), 800);
      } else {
        setPhase(1);
        setListening(true);
      }
    } else if (phase < 4) {
      setPhase(p => p + 1);
      setListening(true);
    } else {
      setPhase(5);
    }
  };

  const currentReplies = phase === 0 ? quickReplies0 : quickReplies1;
  const isEscalating = phase === 5;

  return (
    <div className="flex flex-col screen-enter" style={{ minHeight: '100%' }}>
      {/* Header */}
      <div className="px-5 pt-3 pb-3 flex items-center gap-3"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <button onClick={() => navigate('suspicious-event')} className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="flex-1">
          <h2 className="text-base font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Guardian AI Verification</h2>
          <div className="flex items-center gap-2">
            <WaveformBars active={listening} />
            <span className="text-[10px]" style={{ color: '#4DA3FF', fontFamily: 'var(--font-mono)' }}>
              {listening ? 'Listening...' : 'Processing...'}
            </span>
          </div>
        </div>
        <div className="px-2 py-1 rounded-full" style={{ background: 'rgba(255,167,38,0.12)', border: '1px solid rgba(255,167,38,0.3)' }}>
          <span className="text-[10px] font-semibold" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>94% CONF</span>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col gap-4 px-4 py-4 overflow-y-auto">
        {messages.map((m, i) => (
          <ChatBubble key={i} msg={m}/>
        ))}
        {isEscalating && (
          <div className="flex justify-center animate-fade-in">
            <div className="px-4 py-2 rounded-full" style={{ background: 'rgba(255,68,68,0.12)', border: '1px solid rgba(255,68,68,0.3)' }}>
              <span className="text-xs font-semibold" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>Escalating to emergency...</span>
            </div>
          </div>
        )}
      </div>

      {/* Voice indicator */}
      <div className="mx-4 mb-3 px-4 py-3 rounded-2xl flex items-center justify-center gap-3"
        style={{ background: 'rgba(77,163,255,0.06)', border: '1px solid rgba(77,163,255,0.15)' }}>
        <WaveformBars active={listening} />
        <span className="text-xs" style={{ color: '#4DA3FF', fontFamily: 'var(--font-body)' }}>
          {listening ? 'Tap a response or speak your answer' : 'Processing response...'}
        </span>
      </div>

      {/* Quick replies */}
      {!isEscalating && (
        <div className="px-4 pb-6 flex flex-col gap-2">
          {currentReplies.map(r => (
            <button key={r} onClick={() => handleReply(r)}
              className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
              style={{
                background: r === "I'm okay" ? 'rgba(0,212,170,0.12)' : r.includes('help') || r.includes("can't") || r === 'No response' ? 'rgba(255,68,68,0.12)' : 'rgba(255,255,255,0.06)',
                border: `1px solid ${r === "I'm okay" ? 'rgba(0,212,170,0.3)' : r.includes('help') || r.includes("can't") || r === 'No response' ? 'rgba(255,68,68,0.3)' : 'rgba(255,255,255,0.1)'}`,
                color: r === "I'm okay" ? '#00D4AA' : r.includes('help') || r.includes("can't") || r === 'No response' ? '#FF4444' : '#EEF1F7',
                fontFamily: 'var(--font-display)',
              }}>
              {r}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
