export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Sidebar skeleton */}
      <div className="w-52 flex-shrink-0 animate-pulse" style={{ background: 'var(--color-sidebar-bg)' }} />

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header skeleton */}
        <div className="px-6 py-4 border-b animate-pulse" style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
          <div className="h-3 w-48 rounded bg-gray-200 mb-3" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-200" />
            <div className="space-y-2">
              <div className="h-5 w-40 rounded bg-gray-200" />
              <div className="h-3 w-32 rounded bg-gray-200" />
            </div>
          </div>
        </div>

        {/* Content skeleton */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              {[200, 300, 180].map(h => (
                <div key={h} className="rounded-xl border animate-pulse" style={{ height: h, borderColor: 'var(--color-border)', background: 'var(--color-surface)' }} />
              ))}
            </div>
            <div className="space-y-4">
              {[220, 280].map(h => (
                <div key={h} className="rounded-xl border animate-pulse" style={{ height: h, borderColor: 'var(--color-border)', background: 'var(--color-surface)' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
