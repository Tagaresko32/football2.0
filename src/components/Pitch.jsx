export default function Pitch({ className = "", ratio = "aspect-[3/2]" }) {
  return (
    <div className={`w-full max-w-3xl mx-auto ${ratio} ${className}`}>
      <svg viewBox="0 0 120 80" className="w-full h-full rounded-xl shadow-lg">
        {/* Grass */}
        <rect x="0" y="0" width="120" height="80" fill="#2e7d32" />
        {/* Lighter stripes */}
        {[...Array(6)].map((_, i) => (
          <rect key={i} x={i * 20} y="0" width="10" height="80" fill="#338a3e" opacity="0.6" />
        ))}

        {/* Boundary */}
        <rect x="2" y="2" width="116" height="76" fill="none" stroke="#fff" strokeWidth="0.8" />

        {/* Halfway line */}
        <line x1="60" y1="2" x2="60" y2="78" stroke="#fff" strokeWidth="0.8" />

        {/* Center circle + spot */}
        <circle cx="60" cy="40" r="9.15" fill="none" stroke="#fff" strokeWidth="0.8" />
        <circle cx="60" cy="40" r="0.6" fill="#fff" />

        {/* Penalty areas */}
        {/* Left */}
        <rect x="2" y="20" width="18" height="40" fill="none" stroke="#fff" strokeWidth="0.8" />
        <rect x="2" y="28" width="6" height="24" fill="none" stroke="#fff" strokeWidth="0.8" />
        <circle cx="14" cy="40" r="0.6" fill="#fff" />
        {/* Right */}
        <rect x="100" y="20" width="18" height="40" fill="none" stroke="#fff" strokeWidth="0.8" />
        <rect x="112" y="28" width="6" height="24" fill="none" stroke="#fff" strokeWidth="0.8" />
        <circle cx="106" cy="40" r="0.6" fill="#fff" />

        {/* Arcs */}
        <path d="M18,30 A10,10 0 0,1 18,50" fill="none" stroke="#fff" strokeWidth="0.8" />
        <path d="M102,30 A10,10 0 0,0 102,50" fill="none" stroke="#fff" strokeWidth="0.8" />

        {/* Corners */}
        <path d="M2,8 A6,6 0 0,1 8,2" fill="none" stroke="#fff" strokeWidth="0.8" />
        <path d="M118,8 A6,6 0 0,0 112,2" fill="none" stroke="#fff" strokeWidth="0.8" />
        <path d="M2,72 A6,6 0 0,0 8,78" fill="none" stroke="#fff" strokeWidth="0.8" />
        <path d="M118,72 A6,6 0 0,1 112,78" fill="none" stroke="#fff" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
