interface SparkleBurstProps {
  burstKey: number;
}

const GEOMETRIC_FLECKS = [
  { color: "#D94126", left: "14%", delay: "0ms", size: 7 },
  { color: "#1F8A70", left: "34%", delay: "50ms", size: 6 },
  { color: "#F59E0B", left: "52%", delay: "20ms", size: 8 },
  { color: "#D94126", left: "70%", delay: "80ms", size: 6 },
  { color: "#1F8A70", left: "86%", delay: "40ms", size: 7 },
];

export default function SparkleBurst({ burstKey }: SparkleBurstProps) {
  if (burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      className="pointer-events-none fixed bottom-16 right-6 w-44 h-16 z-50"
      aria-hidden="true"
    >
      {GEOMETRIC_FLECKS.map((p, idx) => (
        <svg
          key={idx}
          width={p.size}
          height={p.size}
          viewBox="0 0 12 12"
          style={{ left: p.left, animationDelay: p.delay }}
          className="absolute bottom-0 animate-confettiFloat"
        >
          <rect x="3" y="3" width="6" height="6" transform="rotate(45 6 6)" fill={p.color} />
        </svg>
      ))}
    </div>
  );
}
