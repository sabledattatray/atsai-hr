import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#103332] text-white flex flex-col items-center justify-center p-6 text-center">
      <h2 className="text-4xl font-extrabold text-[#C7E86B] font-hero mb-2">404</h2>
      <p className="text-base text-slate-200 mb-6">Page not found in NEXORA HR workspace.</p>
      <Link
        href="/dashboard"
        className="px-4 py-2 bg-[#197D74] hover:bg-[#14665F] text-white rounded-lg text-xs font-bold transition"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
