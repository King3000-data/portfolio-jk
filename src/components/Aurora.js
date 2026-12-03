// Slow-moving colored light behind the whole page. Pure CSS, theme-aware.
export default function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <div className="absolute -top-[20%] -left-[10%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-1),transparent_65%)] blur-3xl" />
      <div className="absolute top-[30%] -right-[15%] h-[55vmax] w-[55vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-2),transparent_65%)] blur-3xl [animation-delay:-8s]" />
      <div className="absolute -bottom-[25%] left-[20%] h-[50vmax] w-[50vmax] animate-aurora rounded-full bg-[radial-gradient(circle,var(--aurora-3),transparent_65%)] blur-3xl [animation-delay:-14s]" />
    </div>
  );
}
