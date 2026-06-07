'use client';

export default function Navigation() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="film-strip-nav">
      <div className="nav-content">
        <div className="nav-brand">
          <span className="nav-brand-text">SRUJAN EPOCH FILMS</span>
        </div>

        <div className="nav-links">
          <a href="#about" className="nav-link" onClick={(e) => scrollToSection(e, '#about')}>ABOUT</a>
          <a href="#work" className="nav-link" onClick={(e) => scrollToSection(e, '#work')}>WORK</a>
          <a href="#movies" className="nav-link" onClick={(e) => scrollToSection(e, '#movies')}>PROJECTS</a>
          <a href="#process" className="nav-link" onClick={(e) => scrollToSection(e, '#process')}>PROCESS</a>
          <a href="#contact" className="nav-link" onClick={(e) => scrollToSection(e, '#contact')}>CONTACT</a>
        </div>
      </div>
    </nav>
  );
}
