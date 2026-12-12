export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-8 text-3xl font-bold tracking-[-0.05em] sm:mb-10 sm:text-5xl">
      {children}
    </h2>
  );
}
