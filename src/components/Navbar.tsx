import { Fragment, useEffect, useState } from 'react';

export type NavSection = 'projects' | 'skills' | 'about' | 'resume' | 'contact';

interface NavbarProps {
  onSelectSection: (section: NavSection) => void;
  onResetHome: () => void;
}

const NAV_ITEMS: { label: string; section: NavSection }[] = [
  { label: 'Projects', section: 'projects' },
  { label: 'Skills', section: 'skills' },
  { label: 'About', section: 'about' },
  { label: 'Resume', section: 'resume' },
];

export function Navbar({ onSelectSection, onResetHome }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (section: NavSection) => {
    setMenuOpen(false);
    onSelectSection(section);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        {/* Logo (left) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onResetHome();
          }}
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          <span className="font-[family-name:var(--font-heading)] text-[21px] sm:text-[26px] tracking-tight text-white whitespace-nowrap">
            Ranalini®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white select-none tracking-[-0.02em] leading-none"
          >
            ✳︎
          </span>
        </a>

        {/* Desktop nav links (center, hidden below md) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center text-[23px] text-white"
        >
          {NAV_ITEMS.map((item, idx) => (
            <Fragment key={item.section}>
              <a
                href={`#${item.section}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.section);
                }}
                className="hover:opacity-60 transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
              >
                {item.label}
              </a>
              {idx < NAV_ITEMS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre">
                  {', '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        {/* Desktop CTA (right, hidden below md) */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('contact');
          }}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4"
        >
          Get in touch
        </a>

        {/* Mobile hamburger (visible below md) */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay (z-index: 9) */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-black/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col items-start gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.section}
              href={`#${item.section}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.section);
              }}
              className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </>
  );
}
