import React from "react";
import { GiPaperPlane } from "react-icons/gi";
import { Layer } from "../parts";

// back to front; sizes and positions in % of the scene
const clouds = [
  { depth: 0.3, left: 38, bottom: 48, width: 20, opacity: 0.1, dur: 34 },
  { depth: 0.3, left: 74, bottom: 58, width: 17, opacity: 0.1, dur: 28 },
  { depth: 0.6, left: 56, bottom: 22, width: 26, opacity: 0.14, dur: 26 },
  { depth: 1, left: 22, bottom: -4, width: 28, opacity: 0.18, dur: 24 },
  { depth: 1, left: 76, bottom: 2, width: 30, opacity: 0.18, dur: 20 },
];

const planes = [
  { top: 30, size: 34, dur: 26, delay: -9, bob: 3.4 },
  { top: 55, size: 24, dur: 34, delay: -24, bob: 2.8 },
  { top: 68, size: 42, dur: 22, delay: -4, bob: 3.8 },
];

// Light: paper planes gliding between slow clouds
function Clouds() {
  return (
    <>
      {clouds.map(({ depth, left, bottom, width, opacity, dur }) => (
        <Layer key={left} depth={depth} className="text-third">
          <svg
            viewBox="0 0 200 90"
            className="cloud"
            style={{
              left: `${left}%`,
              bottom: `${bottom}%`,
              width: `${width}%`,
              opacity,
              "--drift": "12%",
              "--dur": `${dur}s`,
              "--delay": `${-dur / 3}s`,
            }}
          >
            <path d="M35 90 A30 30 0 0 1 38 31 A42 42 0 0 1 116 22 A32 32 0 0 1 163 41 A25 25 0 0 1 165 90 Z" />
          </svg>
        </Layer>
      ))}
      <Layer depth={0.8} className="text-third">
        {planes.map(({ top, size, dur, delay, bob }) => (
          <span
            key={top}
            className="bat-flight paper-plane"
            style={{ top: `${top}%`, "--dur": `${dur}s`, "--delay": `${delay}s` }}
          >
            <span className="bat-bob" style={{ "--bob-dur": `${bob}s` }}>
              <GiPaperPlane size={size} />
            </span>
          </span>
        ))}
      </Layer>
    </>
  );
}

export default Clouds;
