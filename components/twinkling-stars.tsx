const placements = [
  "top-[14%] left-[9%] [--glimmer-delay:-1.4s] [--glimmer-duration:9s]",
  "top-[17%] right-[24%] [--glimmer-delay:-0.1s] [--glimmer-duration:10s]",
  "top-[28%] right-[31%] hidden sm:block [--glimmer-delay:-2s] [--glimmer-duration:11s]",
  "top-[38%] left-[14%] [--glimmer-delay:-11s] [--glimmer-duration:16s]",
  "top-[52%] right-[7%] [--glimmer-delay:-8s] [--glimmer-duration:12s]",
  "top-[69%] right-[20%] sm:right-[27%] [--glimmer-delay:-4s] [--glimmer-duration:11s]",
  "top-[76%] left-[35%] [--glimmer-delay:-9s] [--glimmer-duration:16s]",
  "top-[88%] right-[15%] [--glimmer-delay:-12s] [--glimmer-duration:17s]",
];

export default function TwinklingStars() {
  return (
    <div className="absolute inset-0">
      {placements.map((placement) => (
        <span
          key={placement}
          className={`absolute size-[2.5px] rounded-full bg-[#eef7ff] opacity-[0.2] shadow-[0_0_3px_1px_#b9d7ff9c,0_0_8px_2px_#77baff60] motion-safe:animate-sky-glimmer ${placement}`}
        />
      ))}
    </div>
  );
}
