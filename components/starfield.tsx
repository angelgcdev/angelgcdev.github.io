import TwinklingStars from "@/components/twinkling-stars";

const clusters = [
  { x: 17, y: 32, width: 15, height: 24 },
  { x: 66, y: 24, width: 20, height: 19 },
  { x: 82, y: 71, width: 17, height: 24 },
  { x: 39, y: 79, width: 21, height: 17 },
];

function makeStarShadows(count: number, seed: number, brightness: number) {
  let state = seed;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };

  return Array.from({ length: count }, (_, index) => {
    const cluster = clusters[Math.floor(random() * clusters.length)];
    const clustered = index % 3 !== 0;
    const x = clustered ? cluster.x + (random() + random() - 1) * cluster.width : 2 + random() * 96;
    const y = clustered ? cluster.y + (random() + random() - 1) * cluster.height : 2 + random() * 96;
    const tone = random();
    const color = tone < 0.09 ? "255 222 174" : tone < 0.46 ? "224 237 255" : "162 199 239";
    const alpha = (brightness * (0.5 + random() * 0.5)).toFixed(2);
    return `${x.toFixed(2)}vw ${y.toFixed(2)}vh 0 rgb(${color} / ${alpha})`;
  }).join(", ");
}

const layers = [
  { size: "size-px", shadows: makeStarShadows(68, 11939, 0.43) },
  { size: "size-[1.5px]", shadows: makeStarShadows(23, 51523, 0.5) },
  { size: "size-[2px]", shadows: makeStarShadows(8, 38116, 0.65) },
  { size: "hidden size-px sm:block", shadows: makeStarShadows(83, 20269, 0.35) },
];

export default function Starfield() {
  return (
    <div aria-hidden="true" className="starfield pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(ellipse_at_72%_34%,#0e1b35,transparent_68%)]">
      {layers.map(({ size, shadows }) => (
        <span key={size} className={`absolute top-0 left-0 rounded-full ${size}`} style={{ boxShadow: shadows }} />
      ))}
      <TwinklingStars />
    </div>
  );
}
