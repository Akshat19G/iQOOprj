import { useApp } from '../context';

type EntryType = 'session' | 'activation' | 'simulation' | 'emergency';
interface HistoryEntry {
  date: string;
  label: string;
  type: EntryType;
  status: 'completed' | 'no-incident' | 'cancelled' | 'active';
  detail: string;
}

const entries: HistoryEntry[] = [
  { date: 'Today', label: 'Safety Session — Walking Home', type: 'session', status: 'completed', detail: '30 min · Koregaon Park' },
  { date: 'Today', label: 'Guardian Activated', type: 'activation', status: 'no-incident', detail: '9:42 PM · 18 min active' },
  { date: 'Yesterday', label: 'Safety Session — Late Office Exit', type: 'session', status: 'completed', detail: '35 min · FC Road → Baner' },
  { date: 'Yesterday', label: 'Guardian Activated', type: 'activation', status: 'no-incident', detail: '7:15 PM · 42 min active' },
  { date: 'Aug 22', label: 'Emergency Simulation', type: 'simulation', status: 'completed', detail: 'Demo Mode · Scenario B' },
  { date: 'Aug 20', label: 'Safety Session — Market Run', type: 'session', status: 'completed', detail: '15 min · Aundh' },
];

const typeConfig: Record<EntryType, { icon: string; color: string; bg: string }> = {
  session: { icon: '⏱', color: '#4DA3FF', bg: 'rgba(77,163,255,0.12)' },
  activation: { icon: '🛡', color: '#00D4AA', bg: 'rgba(0,212,170,0.1)' },
  simulation: { icon: '▶', color: '#6C7CFF', bg: 'rgba(108,124,255,0.12)' },
  emergency: { icon: '🚨', color: '#FF4444', bg: 'rgba(255,68,68,0.12)' },
};

const statusLabel: Record<HistoryEntry['status'], { text: string; color: string }> = {
  completed: { text: 'Completed', color: '#00D4AA' },
  'no-incident': { text: 'No Incident', color: '#4DA3FF' },
  cancelled: { text: 'Cancelled', color: '#FFA726' },
  active: { text: 'Active', color: '#4DA3FF' },
};

export default function History() {
  const { navigate } = useApp();

  let lastDate = '';

  return (
    <div className="flex flex-col pb-8 screen-enter" style={{ minHeight: '100%' }}>
      <div className="px-5 pt-4 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7' }}>History</h2>
          <p className="text-sm mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>{entries.length} events</p>
        </div>
        <button onClick={() => navigate('evidence-vault')}
          className="px-3 py-1.5 rounded-xl text-xs font-semibold"
          style={{ background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.25)', color: '#FF4444', fontFamily: 'var(--font-display)' }}>
          Evidence Vault
        </button>
      </div>

      {/* Summary chips */}
      <div className="px-5 flex gap-2 mb-4">
        {[
          { label: '4 Sessions', color: '#4DA3FF' },
          { label: '0 Emergencies', color: '#00D4AA' },
          { label: '7 days', color: '#4A5268' },
        ].map(c => (
          <div key={c.label} className="px-3 py-1.5 rounded-full"
            style={{ background: `${c.color}12`, border: `1px solid ${c.color}25` }}>
            <span className="text-[11px] font-semibold" style={{ color: c.color, fontFamily: 'var(--font-mono)' }}>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="px-5">
        {entries.map((entry, i) => {
          const showDate = entry.date !== lastDate;
          lastDate = entry.date;
          const cfg = typeConfig[entry.type];
          const sLabel = statusLabel[entry.status];
          return (
            <div key={i}>
              {showDate && (
                <p className="text-[11px] font-bold mb-2 mt-4 first:mt-0 tracking-wider"
                  style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>
                  {entry.date.toUpperCase()}
                </p>
              )}
              <div className="flex items-center gap-3 py-3 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                {/* Timeline dot + line */}
                <div className="flex flex-col items-center" style={{ width: 32, minHeight: 44 }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: cfg.bg }}>
                    <span className="text-sm">{cfg.icon}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{entry.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{entry.detail}</p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-1 rounded-full shrink-0"
                  style={{ color: sLabel.color, background: `${sLabel.color}12`, border: `1px solid ${sLabel.color}25`, fontFamily: 'var(--font-mono)' }}>
                  {sLabel.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="px-5 mt-6">
        <p className="text-center text-xs" style={{ color: '#2a3040', fontFamily: 'var(--font-mono)' }}>History retained for 30 days</p>
      </div>
    </div>
  );
}
