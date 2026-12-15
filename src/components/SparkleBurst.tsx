interface SparkleBurstProps {
  burstKey: number;
}

const PARTICLES = [
  { emoji: "⭐", left: "15%", delay: "0ms" },
  { emoji: "✨", left: "32%", delay: "60ms" },
  { emoji: "🪙", left: "50%", delay: "30ms" },
  { emoji: "💖", left: "68%", delay: "90ms" },
  { emoji: "🌸", left: "84%", delay: "45ms" },
];

export default function SparkleBurst({ burstKey }: SparkleBurstProps) {
  if (burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      className="pointer-events-none fixed bottom-16 right-6 w-48 h-20 z-50"
      aria-hidden="true"
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          style={{ left: p.left, animationDelay: p.delay }}
          className="absolute bottom-0 text-lg animate-confettiFloat"
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
