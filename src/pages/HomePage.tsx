import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Phone, ShoppingBag, Star } from 'lucide-react';
import { MenuCategoryId, PageRoute } from '../types';
import { HOME_MENU_PREVIEW, IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from '../components/SafeImage';
import { ReviewsSection } from '../components/ReviewsSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

const MENU_TABS = HOME_MENU_PREVIEW.map((cat) => ({
  id: cat.id,
  label: cat.label,
}));

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>(HOME_MENU_PREVIEW[0].id);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentItems =
    HOME_MENU_PREVIEW.find((cat) => cat.id === activeCategory)?.items ?? HOME_MENU_PREVIEW[0].items;

  return (
    <main>
      {/* 1. Full-Screen Cinematic Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
      >
        <SafeImage
          src={IMAGES.eveningCourtyard}
          alt="The Dutchman's Street evening courtyard illuminated with string lights"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/55 to-primary/85" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-16 pt-28 pb-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-surface/10 backdrop-blur-sm border border-secondary-fixed-dim/40 text-secondary-fixed mb-8">
            <Star className="w-4 h-4 text-secondary-fixed-dim fill-secondary-fixed-dim" />
            <span className="text-[12px] font-semibold tracking-[0.08em] tabular-nums">
              {RESTAURANT_INFO.rating} Stars · {RESTAURANT_INFO.reviewCount} Reviews
            </span>
          </div>

          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-on-primary max-w-4xl mb-6 text-balance">
            Where Heritage Meets Exceptional Taste
          </h1>

          <p className="text-[18px] leading-[28px] text-on-primary/90 max-w-2xl mb-10">
            Discover a memorable dining experience in the heart of historic Matara, where timeless
            charm meets delicious flavours and warm Sri Lankan hospitality.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('menu')}
              className="w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary-container text-on-primary border border-secondary-fixed-dim/60 hover:bg-primary px-8 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Explore Our Menu
            </button>
            <a
              href={RESTAURANT_INFO.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim px-8 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Place an Order</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-surface/10 backdrop-blur-sm text-on-primary border border-on-primary/40 hover:border-secondary-fixed-dim hover:text-secondary-fixed px-8 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Book a Table
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('our-story')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-on-primary/80 hover:text-secondary-fixed transition-colors cursor-pointer"
        >
          <span className="text-[11px] font-medium tracking-[0.06em] uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </section>

      {/* 2. About Us Split Section */}
      <section id="our-story" className="py-20 md:py-28 bg-surface">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <div className="p-3 bg-surface-container-low border border-outline-variant rounded-lg h-full">
                <SafeImage
                  src={IMAGES.heritageEntrance}
                  alt="The Dutchman's Street historic brick entrance and awning"
                  className="w-full h-[380px] md:h-full min-h-[420px] max-h-[520px] object-cover rounded"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">OUR STORY</p>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
                A Taste of Timeless Elegance
              </h2>
              <div className="w-16 h-px bg-secondary" />
              <p className="text-[16px] leading-[26px] text-on-surface-variant">
                Tucked along historic Court Road in Matara, The Dutchman&apos;s Street celebrates the
                architectural soul of Dutch colonial heritage blended with the warmth of southern Sri
                Lankan coastal living.
              </p>
              <p className="text-[16px] leading-[26px] text-on-surface-variant">
                From our brick-and-timber courtyard to our open-air veranda lit by wrought-iron
                streetlamps, every evening is crafted for unhurried conversation, authentic flavours,
                and enduring memories.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Menu Preview Section */}
      <section
        id="menu"
        className="py-20 md:py-28 bg-surface-container-low border-y border-outline-variant"
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
              EXPLORE THE FLAVOURS
            </p>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
              Crafted to Delight
            </h2>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              A curated preview of our kitchen&apos;s favourites—pairing fresh southern coastal
              seafood, heirloom Sri Lankan spices, and wood-fired classics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {MENU_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-lg text-[14px] font-semibold tracking-[0.04em] border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-primary-container bg-primary-container text-on-primary'
                      : 'border-outline-variant bg-surface text-on-surface-variant hover:border-secondary hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-surface border border-outline-variant rounded-lg p-6 md:p-10">
            {currentItems.map((item) => (
              <div
                key={item.name}
                className="pb-5 border-b border-outline-variant/70 flex items-start gap-4"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover shrink-0 border border-outline-variant"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[20px] leading-[26px] sm:text-[22px] sm:leading-[30px] font-medium text-primary">
                      {item.name}
                    </h3>
                    <span className="text-[14px] font-semibold tracking-[0.04em] text-secondary shrink-0 tabular-nums">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">{item.desc}</p>
                  <p className="text-[12px] font-medium tracking-[0.04em] text-outline pt-0.5">
                    {item.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary-container text-on-primary hover:bg-primary px-8 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer"
            >
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* 4. Dining Experience Section */}
      <section id="experience" className="py-20 md:py-28 bg-surface">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
                THE ATMOSPHERE
              </p>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
                More Than Just a Meal
              </h2>
            </div>
            <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-md">
              Whether it is an intimate candlelit dinner or a lively coastal gathering, our spaces
              adapt to every occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.coastalPromenade}
                alt="Dutch Colonial Charm cobblestone walkway"
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-2">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Dutch Colonial Charm
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Stroll beneath wrought-iron streetlamps along cobblestone paths framed by tropical
                  palms and historic brickwork.
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.gardenTables}
                alt="Romantic Dining garden tables by the ocean"
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-2">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Romantic Dining
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Intimate garden tables with ocean breezes and warm twilight glow—ideal for
                  unforgettable evenings.
                </p>
              </div>
            </div>

            <div className="md:col-span-5 bg-surface-container-low border border-outline-variant rounded-lg p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="pb-4 border-b border-outline-variant">
                  <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-1">
                    Family Gatherings
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Generous courtyard seating and welcoming hospitality for every generation.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-1">
                    Special Occasions
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Curated group menus and private garden corners for birthdays, anniversaries, and
                    celebrations.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[0.04em] text-primary hover:text-secondary transition-colors cursor-pointer self-start"
              >
                <span>Inquire for Private Events</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-7 bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              <SafeImage
                src={IMAGES.twilightLounge}
                alt="Tropical Dining Atmosphere twilight garden lounge"
                className="w-full h-72 object-cover"
              />
              <div className="p-6 space-y-2">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Tropical Dining Atmosphere
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Unwind in our open-air coastal lounge under string lights with the sound of the
                  Indian Ocean nearby.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gallery Preview */}
      <section
        id="gallery"
        className="py-20 md:py-28 bg-surface-container-low border-y border-outline-variant"
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
              MOMENTS AT THE DUTCHMAN&apos;S STREET
            </p>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
              A Glimpse Into Our World
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="p-2 bg-surface border border-outline-variant rounded-lg overflow-hidden group text-left cursor-pointer"
            >
              <SafeImage
                src={IMAGES.heritageEntrance}
                alt="Historic brick entrance"
                className="w-full h-64 object-cover rounded group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="p-2 bg-surface border border-outline-variant rounded-lg overflow-hidden group text-left cursor-pointer"
            >
              <SafeImage
                src={IMAGES.eveningCourtyard}
                alt="Evening courtyard string lights"
                className="w-full h-64 object-cover rounded group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="p-2 bg-surface border border-outline-variant rounded-lg overflow-hidden group text-left cursor-pointer"
            >
              <SafeImage
                src={IMAGES.coastalPromenade}
                alt="Cobblestone path and ocean"
                className="w-full h-64 object-cover rounded group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="p-2 bg-surface border border-outline-variant rounded-lg overflow-hidden group text-left sm:col-span-2 lg:col-span-2 cursor-pointer"
            >
              <SafeImage
                src={IMAGES.twilightLounge}
                alt="Twilight garden lounge"
                className="w-full h-72 object-cover rounded group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="p-2 bg-surface border border-outline-variant rounded-lg overflow-hidden group text-left cursor-pointer"
            >
              <SafeImage
                src={IMAGES.gardenTables}
                alt="Garden dining tables"
                className="w-full h-72 object-cover rounded group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Customer Reviews */}
      <ReviewsSection />

      {/* 7. Dark Forest-Green Reservation CTA & Opening Hours */}
      <section
        id="reservations"
        className="py-20 bg-primary-container text-on-primary border-t border-outline-variant"
      >
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary-fixed-dim">
                RESERVATIONS
              </p>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-on-primary text-balance">
                Reserve Your Table Tonight
              </h2>
              <p className="text-[16px] leading-[26px] text-primary-fixed-dim max-w-xl">
                Join us for lunch, sunset drinks, or dinner in our historic courtyard. Walk-ins are
                welcome, and reservations are recommended for weekend evenings.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('reservations')}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-secondary-fixed text-on-secondary-fixed hover:bg-secondary-fixed-dim px-6 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors cursor-pointer"
                >
                  <span>Reserve a Table Online</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={RESTAURANT_INFO.uberEatsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-secondary-fixed-dim/70 text-secondary-fixed hover:bg-secondary-fixed hover:text-on-secondary-fixed px-6 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Place an Order</span>
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-on-primary-fixed-variant text-on-primary hover:border-secondary-fixed-dim hover:text-secondary-fixed px-6 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{RESTAURANT_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-primary/60 border border-on-primary-fixed-variant rounded-lg p-6 md:p-8 space-y-4">
              <h3 className="font-display text-[22px] leading-[30px] font-medium text-secondary-fixed">
                Opening Hours
              </h3>
              <div className="space-y-3 text-[14px] leading-[22px] text-primary-fixed-dim">
                <div className="flex justify-between pb-2 border-b border-on-primary-fixed-variant gap-4">
                  <span>Monday – Thursday</span>
                  <span className="text-on-primary tabular-nums">11:00 AM – 9:30 PM</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-on-primary-fixed-variant gap-4">
                  <span>Friday</span>
                  <span className="text-on-primary tabular-nums">11:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-on-primary-fixed-variant gap-4">
                  <span>Saturday – Sunday</span>
                  <span className="text-on-primary tabular-nums">10:00 AM – 10:00 PM</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Location</span>
                  <span className="text-on-primary text-right">{RESTAURANT_INFO.shortAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
