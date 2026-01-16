import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center transition-all bg-transparent">
      {/* Left: Small Brand/Breadcrumb */}
      <div className="flex items-center">
        <span className="text-[#5d4037] font-medium text-lg tracking-wide hidden md:block">
          Hero
        </span>
      </div>

      {/* Center: Main Logo (Removed as per request) */}
      <div className="flex-1 text-center">
        {/* Placeholder for spacing if needed, or empty */}
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-6">
        <button className="text-[#3d2b1f] hover:opacity-70 transition-opacity" aria-label="Search">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
        <button className="text-[#3d2b1f] hover:opacity-70 transition-opacity" aria-label="Menu">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </header>
  );
}
