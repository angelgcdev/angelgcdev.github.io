export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-8 text-[2rem]/10 font-bold tracking-[-0.04em] sm:mb-10 sm:text-[2.5rem]/[3rem] lg:text-5xl/[3.5rem]">
      {children}
    </h2>
  );
}
