import React from 'react';

const OX = 282;
const OY = 176;
const COS = 0.866;
const SIN = 0.45;

function iso(x: number, y: number, z = 0): [number, number] {
  return [
    Math.round((OX + (x - y) * COS) * 10) / 10,
    Math.round((OY + (x + y) * SIN - z) * 10) / 10,
  ];
}

function pts(coords: Array<[number, number]>): string {
  return coords.map(([px, py]) => `${px},${py}`).join(' ');
}

interface IsoBoxProps {
  x: number;
  y: number;
  z?: number;
  dx: number;
  dy: number;
  dz: number;
  topFill: string;
  leftFill: string;
  rightFill: string;
  stroke: string;
  strokeWidth?: number;
}

function IsoBox({
  x,
  y,
  z = 0,
  dx,
  dy,
  dz,
  topFill,
  leftFill,
  rightFill,
  stroke,
  strokeWidth = 0.9,
}: IsoBoxProps) {
  const b00 = iso(x, y, z);
  const b10 = iso(x + dx, y, z);
  const b11 = iso(x + dx, y + dy, z);
  const b01 = iso(x, y + dy, z);

  const t00 = iso(x, y, z + dz);
  const t10 = iso(x + dx, y, z + dz);
  const t11 = iso(x + dx, y + dy, z + dz);
  const t01 = iso(x, y + dy, z + dz);

  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      <polygon points={pts([b01, b11, t11, t01])} fill={leftFill} />
      <polygon points={pts([b10, b11, t11, t10])} fill={rightFill} />
      <polygon points={pts([t00, t10, t11, t01])} fill={topFill} />
      <line x1={b00[0]} y1={b00[1]} x2={t00[0]} y2={t00[1]} strokeOpacity={0.35} />
    </g>
  );
}

export function RiskAssessmentSchematic() {
  const gridLines: React.ReactNode[] = [];
  for (let gx = -140; gx <= 240; gx += 35) {
    const start = iso(gx, -160, 0);
    const end = iso(gx, 200, 0);
    gridLines.push(
      <line
        key={`gx-${gx}`}
        x1={start[0]}
        y1={start[1]}
        x2={end[0]}
        y2={end[1]}
        stroke="#dbe8fc"
        strokeWidth="0.6"
      />
    );
  }
  for (let gy = -160; gy <= 200; gy += 35) {
    const start = iso(-140, gy, 0);
    const end = iso(240, gy, 0);
    gridLines.push(
      <line
        key={`gy-${gy}`}
        x1={start[0]}
        y1={start[1]}
        x2={end[0]}
        y2={end[1]}
        stroke="#dbe8fc"
        strokeWidth="0.6"
      />
    );
  }

  // Silo cylinder center and dimensions (far upper-center-right)
  const siloCenter = iso(-10, -112, 0);
  const siloTop = iso(-10, -112, 114);

  // Highlighted cooling fan unit center on top face
  const fanCenter = iso(58, -14, 96);

  // Conveyor rollers along x = 25..215 at y = 108..146, z = 22
  const rollers: React.ReactNode[] = [];
  for (let rx = 25; rx <= 215; rx += 14) {
    const rA = iso(rx, 108, 22);
    const rB = iso(rx, 146, 22);
    rollers.push(
      <line
        key={`rol-${rx}`}
        x1={rA[0]}
        y1={rA[1]}
        x2={rB[0]}
        y2={rB[1]}
        stroke="#7da9eb"
        strokeWidth="1.05"
      />
    );
  }

  const legXs = [35, 95, 155, 210];

  // Risk score badge anchor points (aligned cleanly to the right of all left text)
  const badge31 = iso(54, -46, 108);
  const badge62 = iso(-4, 34, 22);
  const badge88 = iso(-28, 102, 10);
  const badge91 = iso(150, 126, 36);

  return (
    <div className="risk-popup-schematic" aria-hidden="true">
      <svg
        viewBox="0 0 500 330"
        className="risk-popup-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="siloGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#eff6ff" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#eff6ff" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="leftFade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="68%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="78%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.94" />
          </linearGradient>
        </defs>

        {/* Faint blueprint floor grid */}
        <g opacity="0.8">{gridLines}</g>

        {/* Upper background cylindrical silo */}
        <g opacity="0.48">
          <path
            d={`M ${siloCenter[0] - 36} ${siloCenter[1]} L ${siloTop[0] - 36} ${siloTop[1]} A 36 16 0 0 1 ${siloTop[0] + 36} ${siloTop[1]} L ${siloCenter[0] + 36} ${siloCenter[1]} A 36 16 0 0 1 ${siloCenter[0] - 36} ${siloCenter[1]} Z`}
            fill="url(#siloGrad)"
            stroke="#c7d9f7"
            strokeWidth="0.85"
          />
          <ellipse
            cx={siloTop[0]}
            cy={siloTop[1]}
            rx="36"
            ry="16"
            fill="#f8fbff"
            fillOpacity="0.65"
            stroke="#c7d9f7"
            strokeWidth="0.85"
          />
          <ellipse
            cx={siloTop[0]}
            cy={siloTop[1] + 24}
            rx="36"
            ry="15"
            stroke="#dce8fc"
            strokeWidth="0.6"
          />
          <ellipse
            cx={siloTop[0]}
            cy={siloTop[1] + 54}
            rx="36"
            ry="15"
            stroke="#dce8fc"
            strokeWidth="0.6"
          />
        </g>

        {/* Subtle mid-left auxiliary enclosure */}
        <g opacity="0.44">
          <IsoBox
            x={-96}
            y={-2}
            z={0}
            dx={52}
            dy={48}
            dz={58}
            topFill="#f1f6fe"
            leftFill="#e6effc"
            rightFill="#dce8fb"
            stroke="#c5daf8"
            strokeWidth={0.75}
          />
        </g>

        {/* Subtle piping connecting pump to main unit */}
        <g stroke="#90b4ec" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.72">
          <polyline
            points={pts([
              iso(-32, 54, 24),
              iso(-32, 54, 46),
              iso(18, 54, 46),
              iso(18, 12, 46),
            ])}
          />
          <polyline
            points={pts([
              iso(-64, 72, 16),
              iso(-14, 72, 16),
            ])}
          />
        </g>

        {/* Centrifugal pump + motor assembly (center-bottom) */}
        <g opacity="0.9">
          <IsoBox
            x={-48}
            y={64}
            z={0}
            dx={52}
            dy={26}
            dz={7}
            topFill="#e4effe"
            leftFill="#cfe2fc"
            rightFill="#bfd7fb"
            stroke="#7ca6eb"
            strokeWidth={0.85}
          />
          <IsoBox
            x={-42}
            y={68}
            z={7}
            dx={26}
            dy={17}
            dz={17}
            topFill="#dbeafe"
            leftFill="#bfdbfe"
            rightFill="#93c5fd"
            stroke="#6a9be8"
            strokeWidth={0.9}
          />
          <IsoBox
            x={-11}
            y={69}
            z={7}
            dx={13}
            dy={15}
            dz={14}
            topFill="#dbeafe"
            leftFill="#bfdbfe"
            rightFill="#93c5fd"
            stroke="#6a9be8"
            strokeWidth={0.9}
          />
        </g>

        {/* Highlighted Critical Asset: Cooling Fan / Blower Housing (Coral-Red Wireframe) */}
        <g>
          {[
            [22, -48],
            [92, -48],
            [92, 18],
            [22, 18],
          ].map(([lx, ly], idx) => {
            const bot = iso(lx, ly, 0);
            const top = iso(lx, ly, 18);
            return (
              <line
                key={`fleg-${idx}`}
                x1={bot[0]}
                y1={bot[1]}
                x2={top[0]}
                y2={top[1]}
                stroke="#ef6155"
                strokeWidth="2.2"
              />
            );
          })}

          <IsoBox
            x={16}
            y={-52}
            z={16}
            dx={82}
            dy={76}
            dz={8}
            topFill="rgba(244, 63, 94, 0.24)"
            leftFill="rgba(244, 63, 94, 0.28)"
            rightFill="rgba(244, 63, 94, 0.36)"
            stroke="#ea5548"
            strokeWidth={0.95}
          />

          <IsoBox
            x={20}
            y={-48}
            z={24}
            dx={74}
            dy={68}
            dz={72}
            topFill="rgba(253, 164, 155, 0.38)"
            leftFill="rgba(248, 113, 113, 0.44)"
            rightFill="rgba(239, 68, 68, 0.56)"
            stroke="#e04f43"
            strokeWidth={1.05}
          />

          {[36, 52, 68, 84].map((lz) => {
            const pA = iso(20, 20, lz);
            const pB = iso(94, 20, lz);
            const pC = iso(94, -48, lz);
            return (
              <polyline
                key={`louv-${lz}`}
                points={pts([pA, pB, pC])}
                stroke="#e04f43"
                strokeOpacity="0.4"
                strokeWidth="0.7"
              />
            );
          })}

          <IsoBox
            x={94}
            y={-28}
            z={42}
            dx={36}
            dy={18}
            dz={14}
            topFill="rgba(253, 164, 155, 0.42)"
            leftFill="rgba(248, 113, 113, 0.48)"
            rightFill="rgba(239, 68, 68, 0.52)"
            stroke="#e04f43"
            strokeWidth={0.85}
          />
          <IsoBox
            x={94}
            y={-4}
            z={32}
            dx={28}
            dy={14}
            dz={12}
            topFill="rgba(253, 164, 155, 0.38)"
            leftFill="rgba(248, 113, 113, 0.44)"
            rightFill="rgba(239, 68, 68, 0.48)"
            stroke="#e04f43"
            strokeWidth={0.8}
          />

          <ellipse
            cx={fanCenter[0]}
            cy={fanCenter[1]}
            rx="27"
            ry="13.5"
            fill="rgba(255, 241, 240, 0.42)"
            stroke="#d84237"
            strokeWidth="1.2"
          />
          <ellipse
            cx={fanCenter[0]}
            cy={fanCenter[1]}
            rx="20"
            ry="10"
            stroke="#e04f43"
            strokeWidth="0.75"
            strokeOpacity="0.75"
          />
          <ellipse
            cx={fanCenter[0]}
            cy={fanCenter[1]}
            rx="11"
            ry="5.5"
            stroke="#e04f43"
            strokeWidth="0.75"
            strokeOpacity="0.65"
          />
          <ellipse
            cx={fanCenter[0]}
            cy={fanCenter[1]}
            rx="4.2"
            ry="2.2"
            fill="#e04f43"
            fillOpacity="0.7"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x2 = fanCenter[0] + Math.cos(rad) * 26;
            const y2 = fanCenter[1] + Math.sin(rad) * 13;
            return (
              <line
                key={`blade-${deg}`}
                x1={fanCenter[0]}
                y1={fanCenter[1]}
                x2={x2}
                y2={y2}
                stroke="#d84237"
                strokeWidth="0.8"
                strokeOpacity="0.65"
              />
            );
          })}
        </g>

        {/* Bottom-right Conveyor Line Assembly */}
        <g opacity="0.9">
          {legXs.map((lx) => {
            const fBot = iso(lx, 148, 0);
            const fTop = iso(lx, 148, 22);
            const bBot = iso(lx, 106, 0);
            const bTop = iso(lx, 106, 22);
            return (
              <g key={`cleg-${lx}`} stroke="#8cb3ee" strokeWidth="1.4">
                <line x1={fBot[0]} y1={fBot[1]} x2={fTop[0]} y2={fTop[1]} />
                <line x1={bBot[0]} y1={bBot[1]} x2={bTop[0]} y2={bTop[1]} strokeOpacity="0.55" />
              </g>
            );
          })}

          <IsoBox
            x={16}
            y={104}
            z={18}
            dx={212}
            dy={46}
            dz={7}
            topFill="rgba(219, 234, 254, 0.55)"
            leftFill="rgba(191, 219, 254, 0.72)"
            rightFill="rgba(147, 197, 253, 0.65)"
            stroke="#7ca6eb"
            strokeWidth={0.9}
          />
          {rollers}
          <polyline
            points={pts([iso(16, 149, 27), iso(228, 149, 27)])}
            stroke="#6a9be8"
            strokeWidth="1.2"
          />
          <polyline
            points={pts([iso(16, 104, 27), iso(228, 104, 27)])}
            stroke="#8cb3ee"
            strokeWidth="1.0"
          />
        </g>

        {/* Left & bottom white fade overlays */}
        <rect className="risk-popup-left-fade" x="0" y="0" width="210" height="330" fill="url(#leftFade)" />
        <rect x="0" y="255" width="500" height="75" fill="url(#bottomFade)" />

        {/* Asset Health / Risk Score Indicator Callouts */}
        <g fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="11" textAnchor="middle">
          <g transform={`translate(${badge31[0]}, ${badge31[1]})`}>
            <circle r="11" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
            <text y="4" fill="#1e293b">31</text>
          </g>

          <g transform={`translate(${badge62[0]}, ${badge62[1]})`}>
            <circle r="11" fill="#ffffff" stroke="#d97706" strokeWidth="2" />
            <text y="4" fill="#1e293b">62</text>
          </g>

          <g transform={`translate(${badge88[0]}, ${badge88[1]})`}>
            <circle r="11" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
            <text y="4" fill="#1e293b">88</text>
          </g>

          <g transform={`translate(${badge91[0]}, ${badge91[1]})`}>
            <circle r="11" fill="#ffffff" stroke="#16a34a" strokeWidth="2" />
            <text y="4" fill="#1e293b">91</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
