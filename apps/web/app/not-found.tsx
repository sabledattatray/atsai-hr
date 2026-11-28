import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center p-6 text-center">
      <h2 className="text-4xl font-extrabold text-[#60A5FA] font-hero mb-2">404</h2>
      <p className="text-base text-slate-200 mb-6">Page not found in NEXORA HR workspace.</p>
      <Link
        href="/dashboard"
        className="px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg text-xs font-bold transition"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
