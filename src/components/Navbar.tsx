import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { IMAGES } from '../data/restaurantData';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparentHero = activePage === 'home' && !scrolled && !mobileOpen;

  const navItems: { label: string; page: PageRoute; sectionId?: string }[] = [
    { label: 'Home', page: 'home', sectionId: 'home' },
    { label: 'Our Story', page: 'about' },
    { label: 'Menu', page: 'menu' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Reviews', page: 'home', sectionId: 'reviews' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header
      className={`${
        activePage === 'home' ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 transition-colors duration-300 ${
        isTransparentHero
          ? 'bg-transparent text-on-primary'
          : 'bg-surface/95 backdrop-blur-sm text-primary border-b border-outline-variant'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 md:px-16 flex justify-between items-center gap-8 py-3.5">
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'home')}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary cursor-pointer"
          aria-label="The Dutchman's Street Home"
        >
          <img
            src={IMAGES.logo}
            alt="The Dutchman's Street"
            referrerPolicy="no-referrer"
            className="h-10 w-10 md:h-11 md:w-11 rounded-full object-cover shrink-0 border border-secondary-fixed-dim/50"
          />
          <span
            className={`font-display text-[18px] md:text-[20px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-300 ${
              isTransparentHero ? 'text-on-primary' : 'text-primary'
            }`}
          >
            The Dutchman&apos;s Street
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive =
              item.label !== 'Reviews' && activePage === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                className={`whitespace-nowrap shrink-0 text-[14px] font-semibold tracking-[0.04em] pb-1 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary ${
                  isActive
                    ? isTransparentHero
                      ? 'text-secondary-fixed-dim border-b-2 border-secondary-fixed-dim'
                      : 'text-primary border-b-2 border-secondary'
                    : isTransparentHero
                    ? 'text-on-primary/90 hover:text-secondary-fixed border-b-2 border-transparent'
                    : 'text-on-surface-variant hover:text-secondary border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('reservations')}
            className={`hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary-container text-on-primary px-6 py-2.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] border transition-all duration-200 active:scale-95 cursor-pointer ${
              isTransparentHero
                ? 'border-secondary-fixed-dim/60 hover:bg-primary'
                : activePage === 'reservations'
                ? 'border-secondary-fixed-dim bg-primary'
                : 'border-transparent hover:bg-primary hover:border-secondary-fixed-dim'
            }`}
          >
            Book a Table
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-lg border transition-colors cursor-pointer ${
              isTransparentHero
                ? 'border-on-primary/30 text-on-primary hover:bg-on-primary/10'
                : 'border-outline-variant text-primary hover:bg-surface-container-low'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface text-on-surface border-t border-b border-outline-variant px-6 py-6 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = item.label !== 'Reviews' && activePage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.sectionId)}
                  className={`text-left text-[14px] font-semibold tracking-[0.04em] py-2.5 px-3 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-surface-container-low text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-secondary hover:bg-surface-container-low/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleLinkClick('reservations')}
            className="w-full text-center bg-primary-container text-on-primary py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] hover:bg-primary transition-colors cursor-pointer"
          >
            Book a Table
          </button>
        </div>
      )}
    </header>
  );
};
