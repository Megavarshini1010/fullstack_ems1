import { Box } from "@mui/material";
import { keyframes, styled } from "@mui/material/styles";

const spinCW = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const spinCCW = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
`;

const Stage = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  background: "#f59a45",
});

export default function EmsLoader() {
  const size = 210;
  const cx = size / 2;
  const cy = size / 2;

  const r1 = cx - 10;
  const r2 = r1 - 14;
  const r3 = r2 - 14;

  const c1 = 2 * Math.PI * r1;
  const c2 = 2 * Math.PI * r2;
  const c3 = 2 * Math.PI * r3;

  const ringStyle = (duration, dir = "cw") => ({
    fill: "none",
    strokeLinecap: "round",
    animation: `${dir === "cw" ? spinCW : spinCCW} ${duration}s cubic-bezier(0.6,0,0.4,1) infinite`,
    transformOrigin: `${cx}px ${cy}px`,
  });

  return (
    <Stage>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@700&display=swap"
        rel="stylesheet"
      />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ overflow: "visible" }}
      >
        {/* Outer ring — purple */}
        <circle
          cx={cx} cy={cy} r={r1}
          stroke="#7c6fcd"
          strokeWidth={7}
          strokeDasharray={`${c1 * 0.7} ${c1 * 0.3}`}
          style={ringStyle(1.4)}
        />

        {/* Middle ring — teal */}
        <circle
          cx={cx} cy={cy} r={r2}
          stroke="#2ecc9a"
          strokeWidth={6}
          strokeDasharray={`${c2 * 0.5} ${c2 * 0.5}`}
          style={ringStyle(1.8, "ccw")}
        />

        {/* Inner ring — coral */}
        <circle
          cx={cx} cy={cy} r={r3}
          stroke="#e8734a"
          strokeWidth={5}
          strokeDasharray={`${c3 * 0.35} ${c3 * 0.65}`}
          style={ringStyle(1.1)}
        />

        {/* EMS text */}
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={size * 0.165}
          fontWeight={700}
          fontFamily="'DM Sans', sans-serif"
          letterSpacing="3"
          style={{ userSelect: "none" }}
        >
          <tspan fill="#7c6fcd">E</tspan>
          <tspan fill="#2ecc9a">M</tspan>
          <tspan fill="#e8734a">S</tspan>
        </text>
      </svg>
    </Stage>
  );
}