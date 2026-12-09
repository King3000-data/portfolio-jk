import { site } from '@/data/content';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8" style={{ paddingBottom: 'max(2rem, env(safe-area-inset-bottom))' }}>
      <div className="container-page flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p>Vidor, Texas · Open to remote work</p>
        <a href="#main" className="transition hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
