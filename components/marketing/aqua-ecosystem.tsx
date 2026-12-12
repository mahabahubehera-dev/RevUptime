import { CheckCircle2 } from 'lucide-react';

interface FlowNode {
  label: string;
  angleDeg: number;
  stroke: string;
  fill: string;
  text: string;
  icon: 'vibration' | 'current' | 'trip' | 'do' | 'ph' | 'temp' | 'gateway' | 'network' | 'cloud' | 'baseline' | 'alert' | 'log';
}

const nodes: FlowNode[] = [
  // Top / Aeration (Amber: -120°, -90°, -60°)
  { label: 'Aerator Vibration', angleDeg: -120, stroke: '#d97706', fill: '#fef3c7', text: '#92400e', icon: 'vibration' },
  { label: 'Motor Current', angleDeg: -90, stroke: '#d97706', fill: '#fef3c7', text: '#92400e', icon: 'current' },
  { label: 'Trip Detection', angleDeg: -60, stroke: '#d97706', fill: '#fef3c7', text: '#92400e', icon: 'trip' },
  // Right / Water Quality (Teal: -30°, 0°, 30°)
  { label: 'Dissolved Oxygen', angleDeg: -30, stroke: '#0d9488', fill: '#ccfbf1', text: '#115e59', icon: 'do' },
  { label: 'Pond pH', angleDeg: 0, stroke: '#0d9488', fill: '#ccfbf1', text: '#115e59', icon: 'ph' },
  { label: 'Water Temp', angleDeg: 30, stroke: '#0d9488', fill: '#ccfbf1', text: '#115e59', icon: 'temp' },
  // Bottom / Edge & Cloud (Blue: 60°, 90°, 120°)
  { label: 'Edge Gateway', angleDeg: 60, stroke: '#0284c7', fill: '#e0f2fe', text: '#075985', icon: 'gateway' },
  { label: '4G / LoRaWAN', angleDeg: 90, stroke: '#0284c7', fill: '#e0f2fe', text: '#075985', icon: 'network' },
  { label: 'Cloud Telemetry', angleDeg: 120, stroke: '#0284c7', fill: '#e0f2fe', text: '#075985', icon: 'cloud' },
  // Left / AI & Alerts (Indigo: 150°, 180°, 210°)
  { label: 'Baseline AI', angleDeg: 150, stroke: '#4f46e5', fill: '#e0e7ff', text: '#3730a3', icon: 'baseline' },
  { label: 'Instant Alerts', angleDeg: 180, stroke: '#4f46e5', fill: '#e0e7ff', text: '#3730a3', icon: 'alert' },
  { label: 'Shift Logs', angleDeg: 210, stroke: '#4f46e5', fill: '#e0e7ff', text: '#3730a3', icon: 'log' },
];

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function NodeGlyph({ icon, color }: { icon: FlowNode['icon']; color: string }) {
  switch (icon) {
    case 'vibration':
      return <path d="M-9 0 L-5 -5 L-2 6 L2 -6 L5 4 L9 0" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />;
    case 'current':
      return <path d="M2 -8 L-5 1 H1 L-2 8 L5 -1 H-1 Z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />;
    case 'trip':
      return (
        <>
          <circle cx="0" cy="0" r="7" fill="none" stroke={color} strokeWidth="1.8" />
          <path d="M0 -4 V1 M0 4 V4.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'do':
      return <path d="M0 -8 C4 -2 6 1 6 4 A6 6 0 1 1 -6 4 C-6 1 -4 -2 0 -8 Z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />;
    case 'ph':
      return (
        <>
          <rect x="-7" y="-6" width="14" height="12" rx="3" fill="none" stroke={color} strokeWidth="1.8" />
          <path d="M-3 0 H3 M0 -3 V3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'temp':
      return (
        <>
          <path d="M0 -8 V3" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="0" cy="5" r="3.5" fill="none" stroke={color} strokeWidth="1.8" />
        </>
      );
    case 'gateway':
      return (
        <>
          <rect x="-7" y="-3" width="14" height="8" rx="2" fill="none" stroke={color} strokeWidth="1.8" />
          <path d="M-3 -3 V-7 M3 -3 V-7" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'network':
      return (
        <>
          <path d="M-7 1 A9 9 0 0 1 7 1 M-4 4 A5 5 0 0 1 4 4" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="0" cy="7" r="1.4" fill={color} />
        </>
      );
    case 'cloud':
      return <path d="M-5 5 H5 A4 4 0 0 0 6 -2 A5 5 0 0 0 -4 -3 A4 4 0 0 0 -5 5 Z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />;
    case 'baseline':
      return <path d="M-8 5 L-3 0 L1 3 L8 -5" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />;
    case 'alert':
      return (
        <>
          <path d="M-5 3 C-5 -3 -3 -6 0 -6 C3 -6 5 -3 5 3 L7 5 H-7 Z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="0" cy="7" r="1.3" fill={color} />
        </>
      );
    case 'log':
      return (
        <>
          <rect x="-6" y="-7" width="12" height="14" rx="2" fill="none" stroke={color} strokeWidth="1.8" />
          <path d="M-3 -2 H3 M-3 2 H2" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
  }
}

export function AquaEcosystemSection() {
  const cx = 280;
  const cy = 280;
  const ringR = 232;
  const nodeR = 166;

  return (
    <section className="section light-section">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto pb-10">
          <span className="section-eyebrow">UNIFIED POND &amp; AERATOR MONITORING</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-2">
            Connected visibility from pond water to aerator drive.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <svg
              viewBox="0 0 560 560"
              className="w-full max-w-[540px] h-auto"
              role="img"
              aria-label="RevUptime connected aquaculture ecosystem flow connecting aerator vibration and current, shrimp pond DO and pH sensors, edge gateway, and AI alerts"
            >
              {/* Outer segmented ring */}
              <circle cx={cx} cy={cy} r={ringR} fill="none" stroke="#e2e8f0" strokeWidth="4" />
              <path d={arcPath(cx, cy, ringR, -132, -48)} fill="none" stroke="#d97706" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
              <path d={arcPath(cx, cy, ringR, -42, 42)} fill="none" stroke="#0d9488" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
              <path d={arcPath(cx, cy, ringR, 48, 132)} fill="none" stroke="#0284c7" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
              <path d={arcPath(cx, cy, ringR, 138, 222)} fill="none" stroke="#4f46e5" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />

              {/* Quadrant pill labels */}
              <g transform="translate(280, 26)">
                <rect x="-54" y="-12" width="108" height="24" rx="12" fill="#fef3c7" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#b45309">
                  AERATION
                </text>
              </g>
              <g transform="translate(534, 280) rotate(90)">
                <rect x="-64" y="-12" width="128" height="24" rx="12" fill="#ccfbf1" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#0f766e">
                  WATER QUALITY
                </text>
              </g>
              <g transform="translate(280, 534)">
                <rect x="-62" y="-12" width="124" height="24" rx="12" fill="#e0f2fe" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#0369a1">
                  EDGE &amp; CLOUD
                </text>
              </g>
              <g transform="translate(26, 280) rotate(-90)">
                <rect x="-56" y="-12" width="112" height="24" rx="12" fill="#e0e7ff" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="#4338ca">
                  AI &amp; ALERTS
                </text>
              </g>

              {/* Radial dotted spokes & outer nodes */}
              {nodes.map((node) => {
                const rad = (node.angleDeg * Math.PI) / 180;
                const nx = cx + nodeR * Math.cos(rad);
                const ny = cy + nodeR * Math.sin(rad);
                const sx = cx + 76 * Math.cos(rad);
                const sy = cy + 76 * Math.sin(rad);
                const ex = cx + (nodeR - 30) * Math.cos(rad);
                const ey = cy + (nodeR - 30) * Math.sin(rad);

                return (
                  <g key={node.label}>
                    <line
                      x1={sx}
                      y1={sy}
                      x2={ex}
                      y2={ey}
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                      strokeDasharray="3 5"
                    />
                    <g transform={`translate(${nx}, ${ny})`}>
                      <circle r="26" fill="#ffffff" stroke={node.stroke} strokeWidth="2" />
                      <circle r="19" fill={node.fill} />
                      <NodeGlyph icon={node.icon} color={node.text} />
                      <text
                        y="39"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#1e293b"
                      >
                        {node.label}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Center RevUptime Hub */}
              <circle cx={cx} cy={cy} r="68" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="60" fill="#f8fafc" />
              <g transform={`translate(${cx}, ${cy - 16})`}>
                <circle r="17" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
                <path
                  d="M-10 0 H-5 L-2 -6 L2 6 L5 -2 H10"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <text x={cx} y={cy + 16} textAnchor="middle" fontSize="15" fontWeight="700" fill="#0284c7">
                RevUptime
              </text>
              <text x={cx} y={cy + 31} textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="1" fill="#64748b">
                CONNECTED AQUACULTURE
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <p className="text-slate-700 leading-relaxed text-base md:text-[17px]">
              Healthy aquaculture yields rely on uninterrupted aeration, stable water chemistry, and dependable electrical drives. RevApexaqua pairs continuous vibration and motor-current tracking on pond aerators with real-time Dissolved Oxygen (DO) and pH probes in a single interface—giving farm teams advance notice before mechanical wear or water drift escalates overnight.
            </p>
            <p className="text-slate-700 leading-relaxed text-base md:text-[17px]">
              By routing both machine-health signals and pond water readings through the same RevApexaqua edge gateway and explainable AI models, operators receive clear, prioritised maintenance and water-quality alerts rather than reacting after a failure.
            </p>
            <ul className="flex flex-col gap-3.5 pt-2">
              {[
                'Spot aerator bearing and motor faults early, before pond oxygen levels fall.',
                'Continuous telemetry across aerator drives, DO probes, and pH sensors.',
                'One RevApexaqua gateway and alert workflow adapted for shrimp farms.',
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-['Space_Grotesk',sans-serif] font-bold text-slate-950 text-[15.5px] leading-snug"
                >
                  <CheckCircle2 size={20} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
