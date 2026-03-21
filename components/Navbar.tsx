import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-[#003366] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">SMVE Academy</span>
          <span className="hidden sm:inline text-xs text-blue-300 font-medium border border-blue-400 rounded px-1.5 py-0.5">
            ServSafe®
          </span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/#schedule" className="hover:text-blue-200 transition-colors">
            Schedule
          </Link>
          <Link href="/#about" className="hover:text-blue-200 transition-colors">
            About
          </Link>
          <Link
            href="/classes"
            className="bg-[#C8102E] hover:bg-red-700 px-4 py-2 rounded-md transition-colors"
          >
            Register Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
