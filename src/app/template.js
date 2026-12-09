// Page transition: on every navigation three panels (ink, gold, rust) sweep off the screen,
// then the new page fades in. It is pure CSS, so it runs before JavaScript loads and never
// leaves the page covered; the reduced-motion rule in globals.css makes it instant.
export default function Template({ children }) {
  return (
    <>
      <div aria-hidden className="page-curtain bg-[var(--fg)]" style={{ animationDelay: '0s', zIndex: 92 }} />
      <div aria-hidden className="page-curtain bg-accent-3" style={{ animationDelay: '0.08s', zIndex: 91 }} />
      <div aria-hidden className="page-curtain bg-accent" style={{ animationDelay: '0.16s', zIndex: 90 }} />
      <div className="page-enter">{children}</div>
    </>
  );
}
