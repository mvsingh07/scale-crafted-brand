"use client";

import { useId, useState } from "react";
import styles from "./EngineerConstellation.module.css";

const nodes = [
  { name: "APIs", x: 122, y: 90, detail: "Clear contracts. Reliable connections." },
  { name: "Events", x: 326, y: 90, detail: "Independent services, moving together." },
  { name: "Data", x: 366, y: 238, detail: "The right data, exactly where it belongs." },
  { name: "Scale", x: 224, y: 330, detail: "Built to grow without losing its balance." },
  { name: "AI", x: 82, y: 238, detail: "Intelligence woven into useful workflows." },
];

export function EngineerConstellation() {
  const [active, setActive] = useState<number | null>(null);
  const id = useId().replace(/:/g, "");

  return (
    <div className={styles.card}>
      <div className={styles.heading}>
        <span className={styles.kicker}>THE ART OF SYSTEM DESIGN</span>
        <span className={styles.index}>{active === null ? "05 DISCIPLINES" : `0${active + 1} / 05`}</span>
      </div>
      <div className={styles.diagram}>
        <svg viewBox="0 0 448 400" role="img" aria-label="Five connected disciplines orbit a central engineering core: APIs, events, data, scale, and AI.">
          <defs>
            <radialGradient id={`${id}-glow`}>
              <stop stopColor="#C9A55A" stopOpacity="0.22" />
              <stop offset="1" stopColor="#C9A55A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="224" cy="200" r="170" fill={`url(#${id}-glow)`} />
          <g fill="none" stroke="#C9A55A">
            <circle cx="224" cy="200" r="132" opacity="0.12" />
            <circle className={styles.orbit} cx="224" cy="200" r="103" strokeDasharray="2 14" opacity="0.4" />
            {nodes.map((node, i) => (
              <g key={node.name} opacity={active === null || active === i ? 1 : 0.18}>
                <path d={`M224 200 Q${node.x} 200 ${node.x} ${node.y}`} opacity="0.3" />
                <path className={styles.signal} d={`M224 200 Q${node.x} 200 ${node.x} ${node.y}`} pathLength="100" stroke="#E0C27A" strokeWidth="2" strokeDasharray="5 95" style={{ animationDelay: `${i * -0.9}s` }} />
              </g>
            ))}
          </g>
          <g transform="translate(224 200)">
            <rect className={styles.coreRing} x="-48" y="-48" width="96" height="96" rx="22" fill="none" stroke="#C9A55A" strokeOpacity="0.25" />
            <rect x="-36" y="-36" width="72" height="72" rx="16" fill="#12110F" stroke="#C9A55A" strokeOpacity="0.8" />
            <path d="m-10 -12 -13 12 13 12 M10 -12 23 0 10 12 M4 -17 -4 17" fill="none" stroke="#E0C27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        {nodes.map((node, i) => (
          <button
            key={node.name}
            type="button"
            className={styles.node}
            style={{ left: `${node.x / 448 * 100}%`, top: `${node.y / 400 * 100}%` }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(i)}
            aria-label={`${node.name}: ${node.detail}`}
          >
            <span className={styles.nodeNumber}>0{i + 1}</span>
            {node.name}
          </button>
        ))}
      </div>
      <div className={styles.caption}>
        <p className={styles.title}>{active === null ? "Complexity, connected." : nodes[active].name}</p>
        <p className={styles.detail}>{active === null ? "Explore the pieces. See the system." : nodes[active].detail}</p>
        <span className={styles.hint}>HOVER OR TAP A NODE TO EXPLORE</span>
      </div>
    </div>
  );
}
