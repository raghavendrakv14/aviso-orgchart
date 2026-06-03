export function ChartLegend() {
  return (
    <div
      className="absolute bottom-4 left-4 z-10 rounded-lg border bg-white px-3 py-2.5 text-xs shadow-sm"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <p className="font-semibold text-gray-600 mb-2 uppercase tracking-wide text-[10px]">Legend</p>
      <div className="space-y-1.5">
        {/* Emotions */}
        <div className="flex flex-col gap-1">
          {[
            { color: '#16A34A', label: 'Positive' },
            { color: '#D97706', label: 'Neutral' },
            { color: '#EA580C', label: 'Cooling' },
            { color: '#DC2626', label: 'At Risk' },
          ].map(e => (
            <div key={e.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-0.5 rounded" style={{ background: e.color }} />
              <span className="text-gray-600">{e.label}</span>
            </div>
          ))}
        </div>

        <div className="border-t my-1.5" style={{ borderColor: 'var(--color-border)' }} />

        {/* Confidence lines */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke="#94A3B8" strokeWidth="1.5" /></svg>
            <span className="text-gray-600">Confirmed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 3" /></svg>
            <span className="text-gray-600">Likely</span>
          </div>
          <div className="flex items-center gap-1.5">
            <svg width="18" height="4"><line x1="0" y1="2" x2="18" y2="2" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2 4" /></svg>
            <span className="text-gray-600">Unlikely</span>
          </div>
        </div>

        <div className="border-t my-1.5" style={{ borderColor: 'var(--color-border)' }} />

        {/* Roles */}
        <div className="flex flex-col gap-1">
          {[
            { color: '#16A34A', label: 'Champion' },
            { color: '#1D4ED8', label: 'Econ. Buyer' },
            { color: '#DC2626', label: 'Blocker' },
            { color: '#7C3AED', label: 'Influencer' },
          ].map(r => (
            <div key={r.label} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: r.color }} />
              <span className="text-gray-600">{r.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
