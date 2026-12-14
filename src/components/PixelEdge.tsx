interface PixelEdgeProps {
  topColor: string;
  bottomColor: string;
}

/**
 * Stepped pixel-teeth section transition inspired by idk.social.
 */
export function PixelEdge({ topColor, bottomColor }: PixelEdgeProps) {
  const teeth = [
    0, 2, 1, 3, 1, 2, 0, 2, 3, 1, 2, 0, 1, 3, 2, 1, 0, 2, 1, 3, 2, 0, 2, 1, 3, 1, 2, 0, 3, 1, 2, 0,
  ];
  const colW = 100 / teeth.length;

  return (
    <div className="pixel-edge" style={{ background: topColor }} aria-hidden="true">
      <svg viewBox="0 0 100 24" preserveAspectRatio="none">
        {teeth.map((step, idx) => {
          const y = step === 0 ? 18 : step === 1 ? 12 : step === 2 ? 6 : 0;
          return (
            <rect
              key={idx}
              x={idx * colW}
              y={y}
              width={colW + 0.15}
              height={24 - y}
              fill={bottomColor}
            />
          );
        })}
      </svg>
    </div>
  );
}
