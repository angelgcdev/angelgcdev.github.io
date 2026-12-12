const placements = [
  "star-flare top-25 left-[9%] [--glimmer-delay:-1.4s] [--glimmer-duration:9s]",
  "star-flare top-27 right-[12%] [--glimmer-delay:-0.1s] [--glimmer-duration:10s]",
  "top-[19%] right-[27%] hidden sm:block [--glimmer-delay:-2s] [--glimmer-duration:11s]",
  "top-[21%] left-[4%] [--glimmer-delay:-11s] [--glimmer-duration:16s]",
  "top-[29%] right-[9%] sm:right-[36%] [--glimmer-delay:-6s]",
  "top-[36%] left-[13%] [--glimmer-delay:-3s] [--glimmer-duration:15s]",
  "top-[43%] right-[4%] [--glimmer-delay:-8s] [--glimmer-duration:12s]",
  "top-[51%] left-[7%] [--glimmer-delay:-13s] [--glimmer-duration:18s]",
  "top-[59%] right-[20%] sm:right-[27%] [--glimmer-delay:-4s] [--glimmer-duration:11s]",
  "star-flare top-[66%] left-[5%] [--glimmer-delay:-9s] [--glimmer-duration:16s]",
  "top-[72%] right-[6%] sm:right-[16%] [--glimmer-delay:-1s] [--glimmer-duration:12s]",
  "top-[80%] left-[14%] sm:left-[34%] [--glimmer-delay:-7s]",
  "top-[88%] right-[8%] [--glimmer-delay:-12s] [--glimmer-duration:17s]",
  "top-[94%] left-[8%] sm:left-[22%] [--glimmer-delay:-4s] [--glimmer-duration:14s]",
  "top-[97%] right-[16%] [--glimmer-delay:-6s] [--glimmer-duration:11s]",
];

export default function TwinklingStars() {
  return (
    <div className="absolute inset-0">
      {placements.map((placement) => (
        <span
          key={placement}
          className={`absolute size-[3px] rounded-full bg-[#e6faff] opacity-[0.14] shadow-[0_0_5px_1px_#98e5ffcc,0_0_12px_3px_#44beff75] motion-safe:animate-sky-glimmer ${placement}`}
        />
      ))}
    </div>
  );
}
