import Container from "./shared/Container";

const Header = () => (
  <header className="fixed top-0 w-full bg-slate-950/70 backdrop-blur border-b border-slate-900 z-50">
    <Container className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <span className="text-3xl">🛡️</span>
        <h1 className="font-bold text-lg md:text-xl tracking-wide">
          G. S. SECURITY SERVICES
        </h1>
      </div>
      <nav className="flex gap-4 text-sm md:text-base">
        {[
          "About",
          "Clients",
          "Strengths",
          "SOP",
          "Training",
          "Contingency",
          "Contact",
        ].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-3 py-2 rounded-full hover:bg-white/5 transition"
          >
            {link}
          </a>
        ))}
      </nav>
    </Container>
  </header>
);

export default Header;
