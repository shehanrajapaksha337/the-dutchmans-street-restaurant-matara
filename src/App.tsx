import { useCallback, useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReservationPage } from './pages/ReservationPage';
import { ContactPage } from './pages/ContactPage';
import { GooglePlaceProvider } from './context/GooglePlaceContext';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ?? '';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: "The Dutchman's Street — Matara, Sri Lanka",
  about: "Our Story — The Dutchman's Street | Matara, Sri Lanka",
  menu: "Menu | The Dutchman's Street — Matara, Sri Lanka",
  gallery: "Gallery | The Dutchman's Street — Matara, Sri Lanka",
  reservations: "Book a Table — The Dutchman's Street, Matara",
  contact: "Contact — The Dutchman's Street | Matara, Sri Lanka",
};

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  if (hash && hash in ROUTE_TITLES) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(getInitialRoute);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageRoute;
      if (hash && hash in ROUTE_TITLES) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (pendingSection) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        setPendingSection(null);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [activePage, pendingSection]);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setActivePage(page);
    window.history.replaceState(null, '', `#${page}`);
    if (sectionId) {
      setPendingSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const appShell = (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {activePage === 'menu' && <MenuPage onNavigate={handleNavigate} />}
        {activePage === 'gallery' && <GalleryPage onNavigate={handleNavigate} />}
        {activePage === 'reservations' && <ReservationPage />}
        {activePage === 'contact' && <ContactPage />}
      </div>

      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );

  if (!GOOGLE_MAPS_API_KEY) {
    return <GooglePlaceProvider hasMapsKey={false}>{appShell}</GooglePlaceProvider>;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      language="en"
      region="LK"
    >
      <GooglePlaceProvider hasMapsKey={true}>{appShell}</GooglePlaceProvider>
    </APIProvider>
  );
}

