export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#1F3864] border-t-transparent animate-spin" />
        <p className="text-sm text-gray-500">Loading org chart...</p>
      </div>
    </div>
  );
}
