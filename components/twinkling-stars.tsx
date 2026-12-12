const placements = [
  "top-[14%] left-[9%] size-0.5 text-[#ecf4ff] [--glimmer-delay:-1.4s] [--glimmer-duration:9s] [--glimmer-peak:0.76]",
  "top-[17%] right-[24%] size-[1.5px] text-[#ffe8cb] [--glimmer-delay:-0.1s] [--glimmer-duration:13s]",
  "top-[28%] right-[31%] hidden size-px text-[#d6e6ff] sm:block [--glimmer-delay:-2s] [--glimmer-duration:11s]",
  "top-[38%] left-[14%] size-[1.5px] text-[#f5f7ff] [--glimmer-delay:-11s] [--glimmer-duration:16s]",
  "top-[52%] right-[7%] size-0.5 text-[#e7efff] [--glimmer-delay:-8s] [--glimmer-duration:12s] [--glimmer-peak:0.7]",
  "top-[69%] right-[20%] size-px text-[#d6e6ff] sm:right-[27%] [--glimmer-delay:-4s] [--glimmer-duration:14s]",
  "top-[76%] left-[35%] size-[1.5px] text-[#ffe8cb] [--glimmer-delay:-9s] [--glimmer-duration:19s]",
  "top-[88%] right-[15%] size-[1.5px] text-[#f5f7ff] [--glimmer-delay:-12s] [--glimmer-duration:17s]",
];

export default function TwinklingStars() {
  return (
    <div className="absolute inset-0">
      {placements.map((placement) => (
        <span
          key={placement}
          className={`absolute rounded-full bg-current opacity-40 shadow-[0_0_4px_currentColor] motion-safe:animate-sky-glimmer ${placement}`}
        />
      ))}
    </div>
  );
}
