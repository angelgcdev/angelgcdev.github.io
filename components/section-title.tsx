export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-8 text-3xl font-bold tracking-[-0.05em] before:mb-4 before:block before:h-0.5 before:w-10 before:bg-tertiary before:shadow-[0_0_12px_#5eece399] sm:mb-10 sm:text-5xl">
      {children}
    </h2>
  );
}
