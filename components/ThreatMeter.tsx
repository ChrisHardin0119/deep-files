'use client';

interface Props {
  level: number; // 1-10
}

const LABELS = ['NEGLIGIBLE', 'MINIMAL', 'LOW', 'GUARDED', 'ELEVATED', 'SIGNIFICANT', 'HIGH', 'SEVERE', 'CRITICAL', 'EXISTENTIAL'];

export default function ThreatMeter({ level }: Props) {
  const clamped = Math.max(1, Math.min(10, level));
  const label = LABELS[clamped - 1] || 'UNKNOWN';
  const percentage = clamped * 10;

  const getColor = () => {
    if (clamped <= 3) return '#22c55e';
    if (clamped <= 5) return '#eab308';
    if (clamped <= 7) return '#f97316';
    return '#dc2626';
  };

  return (
    <div className="p-4 rounded-lg" style={{
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-gray-500 tracking-widest">THREAT ASSESSMENT</span>
        <span className="text-xs font-bold tracking-wider" style={{ color: getColor() }}>
          {label}
        </span>
      </div>
      <div className="w-full h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out threat-pulse"
          style={{
            width: `${percentage}%`,
            background: `linear-gradient(90deg, #22c55e, ${getColor()})`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-xs text-gray-700">1</span>
        <span className="text-xs text-gray-700">10</span>
      </div>
    </div>
  );
}
