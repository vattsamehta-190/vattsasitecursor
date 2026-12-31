// A drawn map, not real streets. The city's name decides the layout, so each city gets its
// own and it stays the same every visit.
function randomFrom(text) {
  let seed = 2166136261;
  for (const char of text) seed = Math.imul(seed ^ char.codePointAt(0), 16777619);
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let n = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

function linesEvery(random, least, most) {
  const lines = [];
  for (let at = -800; at <= 800; at += least + random() * (most - least)) lines.push(Math.round(at));
  return lines;
}

export default function CityMap({ city }) {
  const random = randomFrom(city.toLowerCase());
  const side = random() < 0.5 ? -1 : 1;
  const angle = side * (14 + random() * 20);
  const avenues = linesEvery(random, 74, 112);
  const streets = linesEvery(random, 34, 48);
  const middle = avenues.findIndex((x) => x > 0);

  // Everything is drawn around 0,0, where the pin stands, then turned as one piece.
  const parkLeft = avenues[middle + (side > 0 ? -3 : 1)];
  const parkWidth = avenues[middle + (side > 0 ? -1 : 3)] - parkLeft;
  const parkTop = streets[Math.floor(streets.length / 2) - 4];
  const riverX = side * (290 + random() * 60);
  const bend = 50 + random() * 50;
  const river = `M${riverX} -800C${riverX + bend} -480 ${riverX - bend} -240 ${riverX} 0S${riverX + bend} 480 ${riverX} 800`;
  const bridges = [-230, -40, 170].map((y) => Math.round(y + random() * 60));

  return (
    <svg
      aria-hidden="true"
      viewBox="-560 -170 1120 520"
      preserveAspectRatio="xMidYMin slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <rect x="-560" y="-170" width="1120" height="520" fill="#EFE5D6" />
      <g transform={`rotate(${angle.toFixed(1)})`} fill="none" stroke="#FFFBF4">
        <path d={streets.map((y) => `M-800 ${y}H800`).join("")} strokeWidth="5" />
        <path d={avenues.map((x) => `M${x} -800V800`).join("")} strokeWidth="12" />
        <path d={`M${-side * 420} -800L${side * 260} 800`} strokeWidth="12" />
        <rect
          x={parkLeft + 6}
          y={parkTop}
          width={parkWidth - 12}
          height="250"
          rx="10"
          fill="#CBD8C4"
          stroke="none"
        />
        <path d={river} stroke="#A9C7D0" strokeWidth="130" />
        <path d={bridges.map((y) => `M${riverX - 110} ${y}h220`).join("")} strokeWidth="10" />
      </g>
      <circle r="34" cy="-6" fill="#B84A30" opacity="0.18" />
      <path
        d="M0 0C-7 -14 -22 -24 -22 -42a22 22 0 1 1 44 0C22 -24 7 -14 0 0Z"
        fill="#B84A30"
        stroke="#FFFBF4"
        strokeWidth="3"
      />
      <circle cy="-42" r="8" fill="#FFFBF4" />
    </svg>
  );
}
