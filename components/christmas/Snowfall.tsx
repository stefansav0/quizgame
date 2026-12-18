
"use client";

const snowflakes = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: (index * 37 + 13) % 100,
  size: 3 + (index % 6),
  duration: 8 + (index % 10),
  delay: -(index * 1.7),
  opacity: 0.3 + (index % 5) * 0.12,
}));

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="christmas-snowflake absolute rounded-full bg-white"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}

      <style jsx global>{`
        .christmas-snowflake {
          top: -20px;
          animation-name: christmas-snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes christmas-snowfall {
          0% {
            transform: translate3d(0, -20px, 0);
          }

          50% {
            transform: translate3d(25px, 350px, 0);
          }

          100% {
            transform: translate3d(-20px, 800px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .christmas-snowflake {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
