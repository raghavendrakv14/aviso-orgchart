import Link from 'next/link';

export default function ContactNotFound() {
  return (
    <div className="flex h-screen items-center justify-center" style={{ background: 'var(--color-bg)' }}>
      <div className="text-center">
        <p className="text-6xl font-bold text-gray-200 mb-3">404</p>
        <p className="text-sm font-semibold text-gray-700 mb-1">Contact not found</p>
        <p className="text-xs text-gray-400 mb-6">This contact doesn&apos;t exist or hasn&apos;t been added yet.</p>
        <Link
          href="/"
          className="text-xs font-medium px-4 py-2 rounded-md text-white hover:opacity-90 transition-colors"
          style={{ background: 'var(--color-primary)' }}
        >
          Back to accounts
        </Link>
      </div>
    </div>
  );
}
