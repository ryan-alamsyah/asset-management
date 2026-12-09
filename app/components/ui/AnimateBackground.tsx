
import "../style/AnimatedBackground.css";

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">
      <svg
        className="bg-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bgGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#101B3C" />
            <stop offset="50%" stopColor="#172D62" />
            <stop offset="100%" stopColor="#092B49" />
          </linearGradient>

          <radialGradient id="glow">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity=".3" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>

          <pattern
            id="grid"
            width="45"
            height="45"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 45 0 L 0 0 0 45"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity=".045"
            />
          </pattern>
          <filter id="blur">
            <feGaussianBlur stdDeviation="35" />
          </filter>
        </defs>

        {/* Background */}
        <rect width="1440" height="900" fill="url(#bgGradient)" />
        <rect width="1440" height="900" fill="url(#grid)" />

        {/* Glowing objects */}
        <circle
          cx="250" cy="200" r="220"
          fill="url(#glow)"
          className="glow-one"
        />
        <circle
          cx="1200" cy="650" r="280"
          fill="url(#glow)"
          className="glow-two"
        />

        {/* Floating circles */}
        <circle
          cx="250" cy="300" r="100"
          fill="#38BDF8" opacity=".06"
          className="float-one"
        />
        <circle
          cx="1100" cy="250" r="150"
          fill="#818CF8" opacity=".08"
          className="float-two"
        />
        <circle
          cx="800" cy="750" r="90"
          fill="#2DD4BF" opacity=".07"
          className="float-three"
        />

        {/* Flowing lines */}
        <path
          d="M-100 650 Q350 350 700 600 T1500 400"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity=".16"
          strokeWidth="2"
          className="flow-line"
        />
        <path
          d="M-100 720 Q400 450 800 700 T1500 500"
          fill="none"
          stroke="#818CF8"
          strokeOpacity=".13"
          strokeWidth="2"
          className="flow-line flow-delay"
        />

        {/* Small particles */}
        {[
          [200, 150], [450, 400], [800, 200],
          [1100, 500], [1300, 180], [650, 750],
          [350, 700], [950, 400]
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3"
            fill="#7DD3FC"
            className="particle"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
