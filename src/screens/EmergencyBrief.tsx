import { useApp } from '../context';

export default function EmergencyBrief() {
  const { navigate } = useApp();

  const fields = [
    { label: 'User', val: 'Aryan Mehta' },
    { label: 'Incident Type', val: 'Possible Road Accident', color: '#FF4444' },
    { label: 'Confidence', val: '94%', color: '#FF4444' },
    { label: 'Location', val: 'Koregaon Park, Pune', color: '#4DA3FF' },
    { label: 'Time', val: '9:42 PM · Aug 24, 2026' },
    { label: 'User Response', val: 'No Response', color: '#FFA726' },
    { label: 'Battery', val: '37%', color: '#FFA726' },
    { label: 'Network', val: '5G' },
    { label: 'Nearby Emergency Facility', val: 'Manipal Hospital · 1.2 km', color: '#4DA3FF' },
  ];

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      {/* Nav */}
      <div className="px-5 pt-3 pb-3 flex items-center gap-3">
        <button onClick={() => navigate('emergency-dashboard')} className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" stroke="#8A93A8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h2 className="text-base font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Emergency Brief</h2>
      </div>

      {/* Alert card */}
      <div className="mx-4 rounded-2xl overflow-hidden mb-5" style={{ border: '1.5px solid rgba(255,68,68,0.35)' }}>
        {/* Card header */}
        <div className="px-5 py-4" style={{ background: 'linear-gradient(135deg, rgba(180,10,10,0.6), rgba(100,5,5,0.5))' }}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">🚨</span>
            <span className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>GUARDIAN EMERGENCY ALERT</span>
          </div>
          <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: '#fff' }}>
            Possible Road Accident
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-mono)' }}>Auto-generated · 9:42 PM</p>
        </div>

        {/* Fields */}
        <div style={{ background: 'rgba(255,68,68,0.04)' }}>
          {fields.map((f, i) => (
            <div key={f.label} className="flex items-center justify-between px-5 py-3"
              style={{ borderBottom: i < fields.length - 1 ? '1px solid rgba(255,68,68,0.1)' : 'none' }}>
              <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{f.label}</span>
              <span className="text-xs font-semibold text-right" style={{ color: f.color || '#EEF1F7', fontFamily: 'var(--font-mono)', maxWidth: '55%' }}>{f.val}</span>
            </div>
          ))}
        </div>

        {/* Location CTA */}
        <div className="px-5 py-4" style={{ background: 'rgba(77,163,255,0.06)', borderTop: '1px solid rgba(77,163,255,0.15)' }}>
          <button onClick={() => navigate('smart-location')}
            className="w-full py-3 rounded-xl text-sm font-bold transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 4px 16px rgba(77,163,255,0.35)' }}>
            VIEW LIVE LOCATION
          </button>
        </div>
      </div>

      {/* Guardian note */}
      <div className="mx-4 px-4 py-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
        <p className="text-xs leading-relaxed" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          This brief was automatically generated and sent to emergency contacts by iQOO Guardian. Data is stored temporarily and will be deleted in 23h 41m.
        </p>
      </div>

      <div className="px-5 mt-4">
        <button onClick={() => navigate('ai-voice-agent')}
          className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(77,163,255,0.1)', border: '1px solid rgba(77,163,255,0.25)', color: '#4DA3FF', fontFamily: 'var(--font-display)' }}>
          Listen to AI Voice Agent Call
        </button>
      </div>
    </div>
  );
}
