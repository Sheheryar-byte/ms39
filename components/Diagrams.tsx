/** Illustrative scientific diagrams. They are NOT patient data and never show measurements. */

export function TopographyDiagram({ className = "" }: { className?: string }) {
  const rings = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg className={className} viewBox="0 0 400 400" role="img" aria-label="Illustrative corneal topography: concentric Placido rings mapping curvature across the cornea">
      <defs>
        <radialGradient id="tg" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#62e6e3" stopOpacity=".28" />
          <stop offset=".6" stopColor="#1f8f7f" stopOpacity=".12" />
          <stop offset="1" stopColor="#0c4a43" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tr" x1="0" x2="1">
          <stop offset="0" stopColor="#62e6e3" />
          <stop offset="1" stopColor="#8fd6a6" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#tg)" />
      {rings.map((i) => {
        const r = 16 + i * 12.5;
        return (
          <ellipse
            key={i}
            cx={200 + i * 0.3}
            cy={200}
            rx={r}
            ry={r * (1 - 0.0035 * i)}
            fill="none"
            stroke="url(#tr)"
            strokeOpacity={0.9 - i * 0.045}
            strokeWidth={i % 3 === 0 ? 1.8 : 1}
          />
        );
      })}
      <path d="M200 6v388M6 200h388" stroke="#62e6e3" strokeOpacity=".25" strokeDasharray="2 6" />
      <circle cx="200" cy="200" r="5" fill="#62e6e3" />
    </svg>
  );
}

export function EpitheliumMap({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" role="img" aria-label="Illustrative epithelial thickness map: colour variation indicates how the corneal surface layer varies in thickness">
      <defs>
        <clipPath id="ec"><circle cx="200" cy="200" r="180" /></clipPath>
        <radialGradient id="e1" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#0c4a43" /><stop offset="1" stopColor="#0c4a43" stopOpacity="0" /></radialGradient>
        <radialGradient id="e2" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#5fb8b0" /><stop offset="1" stopColor="#5fb8b0" stopOpacity="0" /></radialGradient>
        <radialGradient id="e3" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#d8f3e6" /><stop offset="1" stopColor="#d8f3e6" stopOpacity="0" /></radialGradient>
      </defs>
      <g clipPath="url(#ec)">
        <rect width="400" height="400" fill="#8fd1c7" />
        <circle cx="205" cy="215" r="170" fill="url(#e2)" />
        <circle cx="175" cy="170" r="130" fill="url(#e1)" />
        <circle cx="255" cy="250" r="95" fill="url(#e1)" opacity=".8" />
        <circle cx="235" cy="140" r="80" fill="url(#e3)" />
        <circle cx="130" cy="260" r="70" fill="url(#e3)" opacity=".8" />
        {[100, 150, 200, 250, 300].map((p) => (
          <g key={p} stroke="#06141f" strokeOpacity=".12">
            <path d={`M${p} 0V400M0 ${p}H400`} />
          </g>
        ))}
      </g>
      <circle cx="200" cy="200" r="180" fill="none" stroke="#06141f" strokeOpacity=".35" />
    </svg>
  );
}

export function OctSection({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 300" role="img" aria-label="Illustrative cross-section of the cornea showing its layers: epithelium at the surface, then stroma, then endothelium">
      <defs>
        <linearGradient id="og" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#62e6e3" stopOpacity=".9" />
          <stop offset="1" stopColor="#62e6e3" stopOpacity=".05" />
        </linearGradient>
      </defs>
      {/* layered arcs: epithelium (thin), Bowman, stroma (thick), endothelium */}
      <path d="M20 230 Q260 20 500 230" fill="none" stroke="#d8f3e6" strokeWidth="6" />
      <path d="M20 242 Q260 40 500 242" fill="none" stroke="#62e6e3" strokeWidth="2" />
      <path d="M20 252 Q260 54 500 252 L500 280 Q260 90 20 280 Z" fill="url(#og)" opacity=".35" />
      <path d="M20 290 Q260 100 500 290" fill="none" stroke="#8fd6a6" strokeWidth="2" strokeDasharray="1 5" />
      <g fontFamily="var(--font-body)" fontSize="12" fill="#d8f3e6">
        <line x1="260" y1="57" x2="330" y2="30" stroke="#62e6e3" strokeOpacity=".6" />
        <text x="334" y="32">Epithelium</text>
        <line x1="300" y1="130" x2="380" y2="110" stroke="#62e6e3" strokeOpacity=".6" />
        <text x="384" y="114">Stroma</text>
        <line x1="270" y1="150" x2="360" y2="200" stroke="#62e6e3" strokeOpacity=".6" />
        <text x="364" y="204">Endothelium</text>
      </g>
      {/* scan line */}
      <line x1="260" y1="40" x2="260" y2="170" stroke="#62e6e3" strokeWidth="1" strokeDasharray="3 4" />
    </svg>
  );
}

/** Ambient concentric scan motif used as a subtle background. */
export function ScanRings({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 800" aria-hidden="true" focusable="false">
      {[80, 140, 200, 260, 320, 380].map((r, i) => (
        <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="currentColor" strokeOpacity={0.5 - i * 0.07} strokeWidth="1" />
      ))}
      <path d="M400 10v780M10 400h780" stroke="currentColor" strokeOpacity=".15" strokeDasharray="2 8" />
    </svg>
  );
}
