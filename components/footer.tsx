export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/10 py-12 px-6 lg:px-12 mt-auto bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-display font-medium tracking-tight text-on-surface text-lg">
            The Intelligent Atelier
          </span>
          <span className="text-on-surface-variant font-sans text-sm border-l border-outline-variant/20 pl-3 ml-1">
            © {new Date().getFullYear()} AnyoneAI.
          </span>
        </div>
        <div className="flex items-center gap-8 text-sm font-sans text-on-surface-variant">
          <a href="#" className="hover:text-primary transition-colors">Digital Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Manifesto</a>
        </div>
      </div>
    </footer>
  );
}
