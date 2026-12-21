import pixels from "./pixel-details.module.css";
export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 data-reveal="up" className="mb-6 flex items-center gap-3 sm:gap-4 text-[2rem]/10 font-semibold tracking-[-0.04em] sm:mb-8 sm:text-[2.5rem]/[3rem] lg:text-5xl/[3.5rem]">
      <span aria-hidden="true" className={pixels.mark} />
      {children}
    </h2>
  );
}
