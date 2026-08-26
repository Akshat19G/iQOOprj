import { useState, useEffect } from 'react';
import { useApp } from '../context';

export default function EvidenceVault() {
  const { navigate } = useApp();
  const [expiryMins, setExpiryMins] = useState(23 * 60 + 41);

  useEffect(() => {
    const t = setInterval(() => setExpiryMins(m => Math.max(0, m - 1)), 60000);
    return () => clearInterval(t);
  }, []);

  const hours = Math.floor(expiryMins / 60);
  const mins = expiryMins % 60;
  const expiryLabel = `${hours}h ${mins}m`;
  const pct = expiryMins / (24 * 60);

  return (
    <div className="flex flex-col pb-6 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-4 pb-3">
        <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>Evidence Vault</h2>
        <p className="text-sm mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>Temporary emergency recordings</p>
      </div>

      {/* Incident card */}
      <div className="mx-4 mb-4 rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,68,68,0.25)' }}>
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, rgba(80,10,10,0.8), rgba(40,5,5,0.7))' }}>
          <div>
            <p className="text-xs font-bold tracking-widest" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>INCIDENT #001</p>
            <p className="text-base font-bold mt-0.5" style={{ fontFamily: 'var(--font-display)', color: '#fff' }}>Possible Road Accident</p>
          </div>
          <div className="px-2.5 py-1 rounded-full" style={{ background: 'rgba(255,68,68,0.25)', border: '1px solid rgba(255,68,68,0.4)' }}>
            <span className="text-[10px] font-bold" style={{ color: '#FF4444', fontFamily: 'var(--font-mono)' }}>SECURED</span>
          </div>
        </div>

        {/* Data */}
        <div style={{ background: 'rgba(20,10,10,0.8)' }}>
          {[
            { label: 'Time', val: '9:42 PM · Aug 24, 2026' },
            { label: 'Location', val: 'Available — encrypted' },
            { label: 'Audio', val: 'Available — 42 sec' },
            { label: 'Video', val: 'Available — 18 sec' },
          ].map((row, i, arr) => (
            <div key={row.label} className="flex items-center justify-between px-5 py-2.5"
              style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(255,68,68,0.08)' : 'none' }}>
              <span className="text-xs" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.label}</span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#00D4AA' }}/>
                <span className="text-xs font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-mono)' }}>{row.val}</span>
              </div>
            </div>
          ))}

          {/* Expiry */}
          <div className="px-5 py-4" style={{ borderTop: '1px solid rgba(255,68,68,0.1)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold" style={{ color: '#FFA726', fontFamily: 'var(--font-mono)' }}>AUTO-DELETES IN</span>
              <span className="text-sm font-bold" style={{ color: '#FFA726', fontFamily: 'var(--font-display)' }}>{expiryLabel}</span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: 6, background: 'rgba(255,167,38,0.15)' }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${pct * 100}%`, background: 'linear-gradient(90deg, #FFA726, #FF6A00)' }}/>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 flex flex-col gap-3">
        <button className="w-full py-4 rounded-2xl text-base font-bold transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #4DA3FF, #6C7CFF)', color: '#fff', fontFamily: 'var(--font-display)', boxShadow: '0 6px 20px rgba(77,163,255,0.35)' }}>
          SAVE EVIDENCE
        </button>
        <button className="w-full py-3.5 rounded-2xl text-sm font-semibold transition-all active:scale-95"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          DELETE NOW
        </button>
        <button onClick={() => navigate('privacy-center')}
          className="w-full py-3 rounded-2xl text-sm font-medium"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Privacy Center
        </button>
      </div>

      {/* Empty state / footer */}
      <div className="mx-4 mt-5 px-4 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <p className="text-xs text-center" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
          Evidence is stored encrypted on-device and deleted automatically unless saved. Guardian never uploads without consent.
        </p>
      </div>
    </div>
  );
}
