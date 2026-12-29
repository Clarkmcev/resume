import React from "react";
import { Layer, Stars } from "../parts";

// Dark: a ringed planet with a small moon, and a shooting star now and then
function Space() {
  return (
    <>
      <Layer depth={0.3} className="text-fifth">
        <Stars seed={97} count={60} />
        <span className="shooting-star" />
      </Layer>
      <Layer depth={0.8} className="text-third">
        <svg viewBox="-100 -100 200 200" className="planet">
          <g transform="rotate(-20)">
            {/* the far half of the ring is hidden by the planet, the near half
                crosses in front of it */}
            <path d="M-88 0 A88 22 0 0 1 88 0" className="planet-ring" />
            <circle r="50" className="planet-backing" />
            <circle r="50" className="planet-body" />
            <path d="M-88 0 A88 22 0 0 0 88 0" className="planet-ring" />
          </g>
          <circle cx="-68" cy="-64" r="6" className="planet-moon" />
        </svg>
      </Layer>
    </>
  );
}

export default Space;
