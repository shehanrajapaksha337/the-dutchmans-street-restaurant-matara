import React, { useMemo, useState } from 'react';
import { ExternalLink, Info, Search, ShoppingBag, X } from 'lucide-react';
import { MenuCategoryId, MenuItem, PageRoute } from '../types';
import { FULL_MENU_SECTIONS, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from '../components/SafeImage';

interface MenuPageProps {
  onNavigate: (page: PageRoute) => void;
}

const FILTER_OPTIONS: { id: 'all' | MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'All (26)' },
  ...FULL_MENU_SECTIONS.map((section) => ({
    id: section.id,
    label: section.title,
  })),
];

const MenuDishCard: React.FC<{
  item: MenuItem;
  onPreviewPhoto: (item: MenuItem) => void;
}> = ({ item, onPreviewPhoto }) => (
  <article className="border-b border-outline-variant/60 pb-5 flex items-start gap-4">
    <button
      type="button"
      onClick={() => onPreviewPhoto(item)}
      aria-label={`View photo of ${item.name}`}
      className="shrink-0 rounded-lg overflow-hidden border border-outline-variant group cursor-pointer focus:outline-none focus:ring-2 focus:ring-secondary"
    >
      <SafeImage
        src={item.image}
        alt={item.name}
        className="w-24 h-24 sm:w-28 sm:h-28 object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </button>

    <div className="flex-1 min-w-0 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-baseline gap-3">
          <h3 className="font-display text-[20px] leading-[26px] sm:text-[22px] sm:leading-[30px] font-medium text-on-surface">
            {item.name}
          </h3>
          <span className="text-[14px] font-semibold tracking-[0.04em] text-primary shrink-0 tabular-nums">
            {item.price}
          </span>
        </div>
        {item.description && (
          <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
            {item.description}
          </p>
        )}
      </div>
      {item.tags.length > 0 && (
        <p className="text-[12px] font-medium tracking-[0.04em] mt-2.5 text-outline">
          {item.tags.map((tag, idx) => (
            <React.Fragment key={tag}>
              {idx > 0 && <span className="mx-1.5" aria-hidden="true">·</span>}
              <span className={tag === 'Spicy' ? 'text-on-tertiary-fixed-variant font-semibold' : ''}>
                {tag}
              </span>
            </React.Fragment>
          ))}
        </p>
      )}
    </div>
  </article>
);

export const MenuPage: React.FC<MenuPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [photoPreview, setPhotoPreview] = useState<MenuItem | null>(null);

  const visibleSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const categoryFiltered =
      selectedCategory === 'all'
        ? FULL_MENU_SECTIONS
        : FULL_MENU_SECTIONS.filter((sec) => sec.id === selectedCategory);

    if (!query) {
      return categoryFiltered;
    }

    return categoryFiltered
      .map((sec) => {
        const categoryMatches = sec.title.toLowerCase().includes(query);
        const matchingItems = categoryMatches
          ? sec.items
          : sec.items.filter(
              (item) =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.tags.some((t) => t.toLowerCase().includes(query))
            );
        return {
          ...sec,
          items: matchingItems,
        };
      })
      .filter((sec) => sec.items.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <main>
      {/* Refined Menu Header */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-outline-variant pb-10">
          <div className="lg:col-span-8">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary mb-3">
              EXPLORE THE FLAVOURS
            </p>
            <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-primary text-balance">
              Crafted to Delight
            </h1>
            <p className="mt-4 text-[18px] leading-[28px] text-on-surface-variant max-w-2xl">
              From coastal Sri Lankan spice blends and rice feasts to pizzas, pastas, shakes, and
              sundowner floaters served beneath our colonial veranda in Matara.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col lg:items-end gap-4">
            <div className="inline-flex items-start gap-2.5 bg-surface-container-low border border-outline-variant rounded-lg p-3.5 text-left">
              <Info className="w-4 h-4 text-secondary shrink-0 mt-1" />
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Seasonal catch and daily specials vary with Matara&apos;s morning harbour harvest.
              </p>
            </div>
            <a
              href={RESTAURANT_INFO.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-primary-container text-on-primary text-[14px] font-semibold tracking-[0.04em] px-6 py-3 rounded-lg border border-transparent hover:bg-primary hover:border-secondary-fixed-dim transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Place an Order</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Sticky Interactive Category Filter & Search Bar */}
      <section className="sticky top-[69px] md:top-[73px] z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16 py-3.5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, curries, pizzas, shakes..."
                aria-label="Search menu items"
                className="w-full pl-10 pr-9 py-2 text-[14px] bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-outline hover:text-primary cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-on-surface-variant shrink-0">
              Showing {visibleSections.reduce((acc, s) => acc + s.items.length, 0)} dishes across{' '}
              {visibleSections.length} {visibleSections.length === 1 ? 'category' : 'categories'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-lg text-[14px] font-semibold tracking-[0.04em] border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container text-on-primary border-primary-container'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-secondary hover:text-primary'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Menu Grid */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 py-12 md:py-16 space-y-16">
        {visibleSections.length === 0 ? (
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-10 text-center space-y-3">
            <h2 className="font-display text-[24px] font-medium text-primary">No matching dishes found</h2>
            <p className="text-[14px] text-on-surface-variant">
              Try clearing your search or selecting &ldquo;All (26)&rdquo; categories above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          visibleSections.map((section) => (
            <div key={section.id}>
              <div className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-outline-variant pb-4 mb-8 gap-2">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
                    {section.indexLabel}
                  </p>
                  <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary mt-1">
                    {section.title}
                  </h2>
                </div>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {section.subtitle}
                </p>
              </div>

              {section.featured && !searchQuery.trim() ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {section.featured.position === 'left' && (
                    <div className="lg:col-span-4">
                      <div className="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden">
                        <SafeImage
                          src={section.featured.image}
                          alt={section.featured.alt}
                          className="w-full h-64 object-cover"
                        />
                        <div className="p-5">
                          <span className="text-[11px] font-medium tracking-[0.06em] text-secondary">
                            {section.featured.kicker}
                          </span>
                          <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mt-1">
                            {section.featured.title}
                          </h3>
                          <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
                            {section.featured.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {section.items.map((item) => (
                      <MenuDishCard key={item.id} item={item} onPreviewPhoto={setPhotoPreview} />
                    ))}
                  </div>

                  {section.featured.position === 'right' && (
                    <div className="lg:col-span-4">
                      <div className="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden">
                        <SafeImage
                          src={section.featured.image}
                          alt={section.featured.alt}
                          className="w-full h-64 object-cover"
                        />
                        <div className="p-5">
                          <span className="text-[11px] font-medium tracking-[0.06em] text-secondary">
                            {section.featured.kicker}
                          </span>
                          <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary mt-1">
                            {section.featured.title}
                          </h3>
                          <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1.5">
                            {section.featured.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                  {section.items.map((item) => (
                    <MenuDishCard key={item.id} item={item} onPreviewPhoto={setPhotoPreview} />
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </section>

      {/* Book a Table CTA Banner */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 pb-16">
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary mb-2">
              RESERVE YOUR EVENING
            </p>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
              Dine Under the Courtyard Lanterns
            </h2>
            <p className="text-[16px] leading-[26px] text-on-surface-variant mt-3">
              Join us for lunch by the sea or an intimate twilight dinner on The Dutchman&apos;s
              Street in Matara.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={RESTAURANT_INFO.uberEatsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary text-[14px] font-semibold tracking-[0.04em] px-7 py-3.5 rounded-lg transition-all duration-200 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Place an Order</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary-container text-on-primary text-[14px] font-semibold tracking-[0.04em] px-8 py-3.5 rounded-lg border border-transparent hover:bg-primary hover:border-secondary transition-all duration-200 active:scale-95 cursor-pointer"
            >
              Book a Table
            </button>
          </div>
        </div>
      </section>

      {/* Dish Photo Lightbox */}
      {photoPreview && (
        <div
          className="fixed inset-0 z-50 bg-primary/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPhotoPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={photoPreview.name}
        >
          <div
            className="bg-surface border border-outline-variant rounded-xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SafeImage
                src={photoPreview.image}
                alt={photoPreview.name}
                className="w-full max-h-[65vh] object-cover"
              />
              <button
                type="button"
                onClick={() => setPhotoPreview(null)}
                aria-label="Close dish photo"
                className="absolute top-3 right-3 p-2 rounded-full bg-primary/80 text-on-primary hover:bg-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-2">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  {photoPreview.name}
                </h3>
                <span className="text-[14px] font-semibold text-secondary shrink-0 tabular-nums">
                  {photoPreview.price}
                </span>
              </div>
              {photoPreview.description && (
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  {photoPreview.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
