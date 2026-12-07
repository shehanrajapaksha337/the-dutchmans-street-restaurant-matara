import React from 'react';
import { Flame, Leaf, MapPin, Utensils } from 'lucide-react';
import { PageRoute } from '../types';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <main>
      {/* 1. Editorial Hero Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" />
              <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
                OUR STORY
              </span>
            </div>
            <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-primary text-balance">
              A Taste of Timeless Elegance
            </h1>
            <p className="text-[18px] leading-[28px] text-on-surface-variant">
              Where Dutch colonial architectural heritage meets the warmth of coastal Sri Lankan
              hospitality in the historic heart of Matara.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6 border-t border-outline-variant">
              <div className="pt-4">
                <p className="text-[11px] font-medium tracking-[0.06em] text-outline">
                  ESTABLISHED IN
                </p>
                <p className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Matara Fort
                </p>
              </div>
              <div className="h-10 w-px bg-outline-variant hidden sm:block mt-4" />
              <div className="pt-4">
                <p className="text-[11px] font-medium tracking-[0.06em] text-outline">LOCATION</p>
                <p className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  09, Court Road
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-3 md:p-4 bg-surface-container-low border border-outline-variant rounded-lg">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <SafeImage
                  src={IMAGES.heritageEntrance}
                  alt="The Dutchman's Street entrance and warm brick facade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Heritage & Architecture Split-Screen Story Section */}
      <section className="bg-surface-container-low border-y border-outline-variant py-16 md:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-28">
              <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
                HERITAGE &amp; ARCHITECTURE
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
                Rooted in Colonial Brick &amp; Coastal Breeze
              </h2>
              <p className="text-[16px] leading-[26px] text-on-surface-variant">
                Tucked along <strong className="font-semibold text-primary">{RESTAURANT_INFO.address}</strong>,
                The Dutchman&apos;s Street occupies a lovingly restored Dutch-era enclave where
                weathered brickwork, timber joinery, and wrought-iron streetlamps frame every evening.
              </p>
              <p className="text-[16px] leading-[26px] text-on-surface-variant">
                Our courtyard was designed to honor the unhurried rhythm of southern coastal life. As
                twilight settles over the Indian Ocean, warm lantern light spills across cobblestone
                walkways, inviting guests to linger over conversation and craft.
              </p>
              <div className="mt-2 p-5 bg-surface border border-outline-variant rounded-lg flex items-start gap-4">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="text-[14px] font-semibold tracking-[0.04em] text-primary">
                    Visit the Courtyard
                  </p>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-surface border border-outline-variant rounded-lg p-3 flex flex-col gap-3">
                <div className="overflow-hidden rounded-lg aspect-[3/4]">
                  <SafeImage
                    src={IMAGES.coastalPromenade}
                    alt="Wrought-iron streetlamps and coastal garden pathway"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[14px] leading-[22px] text-on-surface-variant px-1">
                  Wrought-iron lanterns lining the cobblestone promenade toward the sea.
                </p>
              </div>
              <div className="bg-surface border border-outline-variant rounded-lg p-3 flex flex-col gap-3 sm:mt-12">
                <div className="overflow-hidden rounded-lg aspect-[3/4]">
                  <SafeImage
                    src={IMAGES.gardenTables}
                    alt="Open-air courtyard dining under tropical palms"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[14px] leading-[22px] text-on-surface-variant px-1">
                  Open-air garden seating framed by tropical palms and ocean horizons.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Culinary Philosophy & Warm Sri Lankan Hospitality */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 py-16 md:py-24">
        <div className="max-w-2xl mb-12">
          <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
            PHILOSOPHY &amp; HOSPITALITY
          </span>
          <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary mt-3 text-balance">
            Crafted with Southern Spice &amp; Sincere Warmth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-5">
            <div className="w-11 h-11 rounded-lg bg-surface border border-outline-variant flex items-center justify-center text-primary">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
              Coastal Culinary Craft
            </h3>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              Every plate celebrates Matara&apos;s coastal bounty—freshly landed seafood, hand-roasted
              spices, and heirloom recipes reimagined with refined technique.
            </p>
          </article>

          <article className="bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-5">
            <div className="w-11 h-11 rounded-lg bg-surface border border-outline-variant flex items-center justify-center text-primary">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
              Locally Sourced Harvest
            </h3>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              We partner closely with southern Sri Lankan fishermen, spice growers, and artisan
              producers to ensure peak freshness in every seasonal menu.
            </p>
          </article>

          <article className="bg-surface-container-low border border-outline-variant rounded-lg p-8 flex flex-col gap-5">
            <div className="w-11 h-11 rounded-lg bg-surface border border-outline-variant flex items-center justify-center text-primary">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
              Unhurried Hospitality
            </h3>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              Guided by genuine Sri Lankan warmth, our team welcomes travelers and locals alike into
              an atmosphere that feels both elevated and effortlessly familiar.
            </p>
          </article>
        </div>
      </section>

      {/* 4. Dining Atmospheres Showcase */}
      <section className="bg-surface-container-low border-t border-outline-variant py-16 md:py-24">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
                DINING ATMOSPHERES
              </span>
              <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary mt-3 text-balance">
                More Than Just a Meal
              </h2>
            </div>
            <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-md">
              From intimate indoor brick salons to breezy twilight tables beneath the palms, each
              corner offers its own distinct character.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded-lg aspect-[16/9]">
                <SafeImage
                  src={IMAGES.twilightLounge}
                  alt="The Dutchman's Street evening dining atmosphere"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 pb-2">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  The Veranda &amp; Courtyard
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1">
                  Dine beneath string lights and coastal breezes, accompanied by the gentle sound of
                  the Indian Ocean.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface border border-outline-variant rounded-lg p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded-lg aspect-[4/3]">
                <SafeImage
                  src={IMAGES.eveningCourtyard}
                  alt="Warm colonial courtyard and stone well"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 pb-2">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  The Heritage Salon
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1">
                  Exposed brick walls, vintage accents, and intimate candlelit tables crafted for
                  memorable gatherings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Reservation CTA Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 py-16 md:py-24">
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
              RESERVATIONS
            </span>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
              Join Us for an Unforgettable Evening
            </h2>
            <p className="text-[16px] leading-[26px] text-on-surface-variant">
              Reserve your table in our Matara courtyard or heritage salon and experience coastal
              dining steeped in history.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary-container text-on-primary text-[14px] font-semibold tracking-[0.04em] px-8 py-3.5 rounded-lg border border-primary-container hover:bg-primary hover:border-secondary-fixed-dim active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Book a Table
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-transparent text-primary text-[14px] font-semibold tracking-[0.04em] px-8 py-3.5 rounded-lg border border-primary-container hover:bg-surface-container active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Explore Menu
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
