export function FarmerCreditPreview() {
  return (
    <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-t-2xl border-b border-hairline bg-obsidian p-6">
      <svg
        viewBox="0 0 420 220"
        className="h-full w-full max-w-[390px]"
        fill="none"
        role="img"
        aria-label="Monochromatic illustration representing a machine learning credit score analysis model"
      >
        {/* Subtle dot backdrop */}
        <rect x="12" y="12" width="396" height="196" rx="14" fill="#141618" stroke="#2c2e32" />

        {/* Input feature nodes */}
        {[58, 96, 134, 172].map((y, idx) => (
          <g key={y}>
            <line x1="76" y1={y} x2="156" y2={76} stroke="#36393e" strokeWidth="1" />
            <line x1="76" y1={y} x2="156" y2={115} stroke="#36393e" strokeWidth="1" />
            <line x1="76" y1={y} x2="156" y2={154} stroke="#36393e" strokeWidth="1" />
            <rect x="34" y={y - 10} width="42" height="20" rx="6" fill="#1B1D20" stroke="#45484e" />
            <rect x="42" y={y - 2} width={idx % 2 === 0 ? 24 : 18} height="4" rx="2" fill="#92959C" />
          </g>
        ))}

        {/* Hidden layer nodes */}
        {[76, 115, 154].map((y) => (
          <g key={`h-${y}`}>
            <line x1="176" y1={y} x2="246" y2={115} stroke="#4a4d52" strokeWidth="1.2" />
            <circle cx="166" cy={y} r="10" fill="#222426" stroke="#A7A9AC" strokeWidth="1.25" />
            <circle cx="166" cy={y} r="3" fill="#F1F1F1" />
          </g>
        ))}

        {/* Model output gauge */}
        <circle cx="298" cy="115" r="52" fill="#1B1D20" stroke="#303030" strokeWidth="1.25" />
        <path
          d="M 262 142 A 44 44 0 1 1 334 142"
          stroke="#2d3035"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 262 142 A 44 44 0 0 1 332 89"
          stroke="#A7A9AC"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <text
          x="298"
          y="112"
          textAnchor="middle"
          fill="#F1F1F1"
          fontFamily="Space Grotesk, sans-serif"
          fontSize="12"
          fontWeight="600"
        >
          ML
        </text>
        <text
          x="298"
          y="128"
          textAnchor="middle"
          fill="#92959C"
          fontFamily="DM Sans, sans-serif"
          fontSize="9"
          letterSpacing="0.8"
        >
          CREDIT
        </text>

        {/* Bottom signal bars */}
        <rect x="364" y="84" width="24" height="62" rx="6" fill="#1B1D20" stroke="#303030" />
        <rect x="370" y="122" width="12" height="18" rx="3" fill="#4a4d52" />
        <rect x="370" y="106" width="12" height="12" rx="3" fill="#A7A9AC" />
      </svg>
    </div>
  );
}

export function FoodSalesDashboardPreview() {
  return (
    <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-t-2xl border-b border-hairline bg-obsidian p-6">
      <svg
        viewBox="0 0 420 220"
        className="h-full w-full max-w-[390px]"
        fill="none"
        role="img"
        aria-label="Monochromatic dashboard illustration representing Tableau business intelligence visualizations"
      >
        <rect x="12" y="12" width="396" height="196" rx="14" fill="#141618" stroke="#2c2e32" />

        {/* Header bar */}
        <rect x="28" y="26" width="110" height="8" rx="4" fill="#A7A9AC" />
        <rect x="328" y="26" width="64" height="8" rx="4" fill="#292B2E" />
        <line x1="28" y1="46" x2="392" y2="46" stroke="#26282b" strokeWidth="1" />

        {/* Top miniature summary cards */}
        {[28, 152, 276].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="58" width="116" height="36" rx="8" fill="#1B1D20" stroke="#303030" />
            <rect x={x + 12} y="69" width={idx === 1 ? 42 : 52} height="5" rx="2.5" fill="#92959C" />
            <rect x={x + 12} y="80" width={idx === 2 ? 64 : 74} height="5" rx="2.5" fill="#3a3d42" />
          </g>
        ))}

        {/* Bar chart panel */}
        <rect x="28" y="106" width="224" height="88" rx="10" fill="#1B1D20" stroke="#303030" />
        <line x1="44" y1="176" x2="236" y2="176" stroke="#303030" strokeWidth="1" />
        {[
          { x: 52, h: 32, fill: '#3d4045' },
          { x: 78, h: 48, fill: '#6c6f75' },
          { x: 104, h: 40, fill: '#4a4d52' },
          { x: 130, h: 58, fill: '#A7A9AC' },
          { x: 156, h: 46, fill: '#6c6f75' },
          { x: 182, h: 52, fill: '#B8BABD' },
          { x: 208, h: 36, fill: '#4a4d52' },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={176 - bar.h}
            width="16"
            height={bar.h}
            rx="4"
            fill={bar.fill}
          />
        ))}

        {/* Donut breakdown panel */}
        <rect x="266" y="106" width="126" height="88" rx="10" fill="#1B1D20" stroke="#303030" />
        <circle cx="312" cy="150" r="24" stroke="#2d3035" strokeWidth="9" />
        <path
          d="M 312 126 A 24 24 0 0 1 334 159"
          stroke="#A7A9AC"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M 334 159 A 24 24 0 0 1 293 165"
          stroke="#6c6f75"
          strokeWidth="9"
        />
        <rect x="348" y="136" width="30" height="5" rx="2.5" fill="#A7A9AC" />
        <rect x="348" y="148" width="24" height="5" rx="2.5" fill="#6c6f75" />
        <rect x="348" y="160" width="28" height="5" rx="2.5" fill="#3d4045" />
      </svg>
    </div>
  );
}
