import type { DesktopScreen } from '../../types';

type EntryType = 'session' | 'activation' | 'simulation';
const rows: { date: string; label: string; type: EntryType; duration: string; status: string; statusColor: string }[] = [
  { date: 'Aug 24, 2026 · 9:42 PM', label: 'Safety Session — Walking Home', type: 'session', duration: '30 min', status: 'Completed', statusColor: '#00D4AA' },
  { date: 'Aug 24, 2026 · 9:30 PM', label: 'Guardian Activated', type: 'activation', duration: '18 min', status: 'No Incident', statusColor: '#4DA3FF' },
  { date: 'Aug 23, 2026 · 7:15 PM', label: 'Safety Session — Late Office Exit', type: 'session', duration: '35 min', status: 'Completed', statusColor: '#00D4AA' },
  { date: 'Aug 23, 2026 · 7:00 PM', label: 'Guardian Activated', type: 'activation', duration: '42 min', status: 'No Incident', statusColor: '#4DA3FF' },
  { date: 'Aug 22, 2026 · 3:10 PM', label: 'Emergency Simulation', type: 'simulation', duration: '—', status: 'Demo Completed', statusColor: '#6C7CFF' },
  { date: 'Aug 20, 2026 · 11:00 AM', label: 'Safety Session — Market Run', type: 'session', duration: '15 min', status: 'Completed', statusColor: '#00D4AA' },
];

const typeColors: Record<EntryType, string> = {
  session: '#4DA3FF',
  activation: '#00D4AA',
  simulation: '#6C7CFF',
};

export default function DesktopHistory({ navigate }: { navigate: (s: DesktopScreen) => void }) {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)', color: '#EEF1F7', letterSpacing: '-0.01em' }}>History</h1>
          <p className="text-sm mt-1" style={{ color: '#4A5268', fontFamily: 'var(--font-body)' }}>
            {rows.length} events · last 7 days
          </p>
        </div>
        <div className="flex gap-2">
          {['All', 'Sessions', 'Activations', 'Simulations'].map(f => (
            <button key={f} className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{ background: f === 'All' ? 'rgba(77,163,255,0.15)' : 'rgba(255,255,255,0.05)', border: `1px solid ${f === 'All' ? 'rgba(77,163,255,0.3)' : 'rgba(255,255,255,0.08)'}`, color: f === 'All' ? '#4DA3FF' : '#4A5268', fontFamily: 'var(--font-body)' }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Summary chips */}
      <div className="flex gap-3 mb-5">
        {[
          { label: '4 Safety Sessions', color: '#4DA3FF' },
          { label: '2 Activations', color: '#00D4AA' },
          { label: '0 Emergencies', color: '#00D4AA' },
          { label: '7 days', color: '#4A5268' },
        ].map(c => (
          <div key={c.label} className="px-3 py-1.5 rounded-full"
            style={{ background: `${c.color}12`, border: `1px solid ${c.color}25` }}>
            <span className="text-xs font-semibold" style={{ color: c.color, fontFamily: 'var(--font-mono)' }}>{c.label}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
        {/* Table header */}
        <div className="grid px-5 py-3" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {['Event', 'Type', 'Duration', 'Status'].map(h => (
            <span key={h} className="text-[10px] font-bold tracking-wider" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{h}</span>
          ))}
        </div>
        {/* Rows */}
        {rows.map((row, i) => (
          <div key={i} className="grid px-5 py-3.5 items-center hover:bg-white/[0.02] transition-colors"
            style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr', borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <div>
              <p className="text-sm font-medium" style={{ color: '#EEF1F7', fontFamily: 'var(--font-body)' }}>{row.label}</p>
              <p className="text-xs mt-0.5" style={{ color: '#4A5268', fontFamily: 'var(--font-mono)' }}>{row.date}</p>
            </div>
            <div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ color: typeColors[row.type], background: `${typeColors[row.type]}18`, border: `1px solid ${typeColors[row.type]}28`, fontFamily: 'var(--font-mono)' }}>
                {row.type.charAt(0).toUpperCase() + row.type.slice(1)}
              </span>
            </div>
            <span className="text-xs" style={{ color: '#8A93A8', fontFamily: 'var(--font-mono)' }}>{row.duration}</span>
            <span className="text-xs font-semibold" style={{ color: row.statusColor, fontFamily: 'var(--font-mono)' }}>{row.status}</span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-center" style={{ color: '#2a3040', fontFamily: 'var(--font-mono)' }}>
        History retained for 30 days · Evidence auto-deletes in 24h unless saved
      </p>
    </div>
  );
}
