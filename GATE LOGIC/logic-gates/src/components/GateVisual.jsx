export default function GateVisual({ type, inputA, inputB, output }) {
  const colorA = inputA ? "yellow" : "gray";
  const colorB = inputB ? "yellow" : "gray";
  const colorOut = output ? "yellow" : "gray";

  if (type === "AND") {
    return (
      <svg width="220" height="140">
        {/* Inputs */}
        <line x1="0" y1="40" x2="80" y2="40" stroke={colorA} strokeWidth="4" />
        <line x1="0" y1="100" x2="80" y2="100" stroke={colorB} strokeWidth="4" />

        {/* Gate */}
        <path
          d="M80 20 L130 20 A50 50 0 0 1 130 120 L80 120 Z"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />

        {/* Output */}
        <line x1="130" y1="70" x2="210" y2="70" stroke={colorOut} strokeWidth="4" />
      </svg>
    );
  }

  if (type === "OR") {
    return (
      <svg width="220" height="140">
        <line x1="0" y1="40" x2="70" y2="40" stroke={colorA} strokeWidth="4" />
        <line x1="0" y1="100" x2="70" y2="100" stroke={colorB} strokeWidth="4" />

        <path
          d="M70 20 Q140 70 70 120 Q100 70 70 20"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />

        <line x1="120" y1="70" x2="210" y2="70" stroke={colorOut} strokeWidth="4" />
      </svg>
    );
  }

  if (type === "NOT") {
    return (
      <svg width="220" height="140">
        <line x1="0" y1="70" x2="80" y2="70" stroke={colorA} strokeWidth="4" />

        <polygon
          points="80,30 80,110 140,70"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />

        <circle cx="150" cy="70" r="8" stroke="white" fill="none" />

        <line x1="158" y1="70" x2="210" y2="70" stroke={colorOut} strokeWidth="4" />
      </svg>
    );
  }

  if (type === "NAND") {
    return (
      <svg width="220" height="140">
        <line x1="0" y1="40" x2="80" y2="40" stroke={colorA} strokeWidth="4" />
        <line x1="0" y1="100" x2="80" y2="100" stroke={colorB} strokeWidth="4" />

        <path
          d="M80 20 L130 20 A50 50 0 0 1 130 120 L80 120 Z"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />

        <circle cx="140" cy="70" r="8" stroke="white" fill="none" />

        <line x1="148" y1="70" x2="210" y2="70" stroke={colorOut} strokeWidth="4" />
      </svg>
    );
  }

  if (type === "NOR") {
    return (
      <svg width="220" height="140">
        <line x1="0" y1="40" x2="70" y2="40" stroke={colorA} strokeWidth="4" />
        <line x1="0" y1="100" x2="70" y2="100" stroke={colorB} strokeWidth="4" />

        <path
          d="M70 20 Q140 70 70 120 Q100 70 70 20"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />

        <circle cx="130" cy="70" r="8" stroke="white" fill="none" />

        <line x1="138" y1="70" x2="210" y2="70" stroke={colorOut} strokeWidth="4" />
      </svg>
    );
  }

  return null;
}