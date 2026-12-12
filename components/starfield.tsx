import TwinklingStars from "@/components/twinkling-stars";
import Spotlight from "@/components/spotlight";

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

  return Array.from({ length: count }, () => {
    const cluster = clusters[Math.floor(random() * clusters.length)];
    const clustered = random() < 0.4;
    const x = clustered ? cluster.x + (random() + random() - 1) * cluster.width : random() * 100;
    const y = clustered ? cluster.y + (random() + random() - 1) * cluster.height : random() * 100;
    const tone = random();
    const color = tone < 0.12 ? "255 232 203" : tone < 0.48 ? "197 218 248" : "239 242 255";
    const alpha = (brightness * (0.3 + 0.7 * random() ** 2)).toFixed(2);
    return `${x.toFixed(2)}vw ${y.toFixed(2)}vh 0 rgb(${color} / ${alpha})`;
  }).join(", ");
}

const layers = [
  { size: "size-px", shadows: makeStarShadows(96, 11939, 0.5) },
  { size: "size-[1.5px]", shadows: makeStarShadows(21, 51523, 0.62) },
  { size: "size-[2px]", shadows: makeStarShadows(5, 38116, 0.72) },
  { size: "hidden size-px sm:block", shadows: makeStarShadows(112, 20269, 0.42) },
];

export default function Starfield() {
  return (
    <div aria-hidden="true" className="starfield pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Spotlight />
      {layers.map(({ size, shadows }) => (
        <span key={size} className={`absolute top-0 left-0 rounded-full ${size}`} style={{ boxShadow: shadows }} />
      ))}
      <TwinklingStars />
    </div>
  );
}
