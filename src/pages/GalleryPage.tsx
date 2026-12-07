import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X, ZoomIn } from 'lucide-react';
import { GalleryCategory, GalleryItem, PageRoute } from '../types';
import { GALLERY_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { useGooglePlaceData } from '../context/GooglePlaceContext';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface ExtendedGalleryItem extends GalleryItem {
  authorName?: string;
  authorUri?: string;
  googleMapsUri?: string;
}

const BASE_FILTER_TABS: { id: 'all' | GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'interior', label: 'Interior Architecture' },
  { id: 'dining', label: 'Dining Spaces' },
  { id: 'evening', label: 'Evening Atmosphere' },
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const placeData = useGooglePlaceData();
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = useMemo(() => {
    if (placeData.photos.length === 0) return BASE_FILTER_TABS;
    return [
      ...BASE_FILTER_TABS,
      { id: 'google-maps' as GalleryCategory, label: 'Google Maps Photos' },
    ];
  }, [placeData.photos.length]);

  const combinedItems = useMemo<ExtendedGalleryItem[]>(() => {
    const googleItems: ExtendedGalleryItem[] = placeData.photos.map((photo, index) => ({
      id: photo.id,
      title: `Guest Moment #${index + 1}`,
      caption: 'Shared on Google Maps by visitors to The Dutchman’s Street in Matara.',
      categoryLabel: 'Google Maps Photo',
      categories: ['google-maps'],
      image: photo.uri,
      alt: `The Dutchman's Street Matara guest photo by ${photo.authorName}`,
      authorName: photo.authorName,
      authorUri: photo.authorUri,
      googleMapsUri: photo.googleMapsUri,
    }));
    return [...GALLERY_ITEMS, ...googleItems];
  }, [placeData.photos]);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return combinedItems;
    return combinedItems.filter((item) => item.categories.includes(filter));
  }, [combinedItems, filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <main className="w-full max-w-7xl mx-auto px-4 md:px-16 py-12 md:py-16">
      {/* Page Header */}
      <section className="max-w-3xl mb-12">
        <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary mb-3">
          MOMENTS AT THE DUTCHMAN&apos;S STREET
        </p>
        <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-primary mb-5 text-balance">
          A Glimpse Into Our World
        </h1>
        <p className="text-[18px] leading-[28px] text-on-surface-variant">
          From sunlit Dutch colonial brick facades and wrought-iron streetlamps to twilight
          gatherings by the Indian Ocean, explore the spaces that define our Matara courtyard.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="mb-10 border-b border-outline-variant/60 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="flex flex-wrap items-center gap-2 md:gap-3"
        >
          {filterTabs.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`whitespace-nowrap shrink-0 text-[14px] font-semibold tracking-[0.04em] px-4 py-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container text-on-primary border-primary-container'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant/60 hover:border-secondary hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <a
          href={placeData.googleMapsUri ?? RESTAURANT_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
        >
          <span>More Photos on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* Masonry Gallery */}
      <section className="columns-1 md:columns-2 lg:columns-3 gap-6">
        {visibleItems.map((item, idx) => (
          <article
            key={item.id}
            className="break-inside-avoid mb-6 group bg-surface-container-low border border-outline-variant/60 rounded-lg overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              aria-label={`View ${item.title} in full screen`}
            >
              <div className="relative overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/25 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-on-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary-container/85 p-3 rounded-lg">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </div>
              <div className="p-4 border-t border-outline-variant/40">
                <p className="text-[11px] font-medium tracking-[0.06em] text-secondary mb-1">
                  {item.categoryLabel}
                </p>
                <h2 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant mt-1">
                  {item.caption}
                </p>
                {item.authorName && (
                  <p className="text-[12px] text-outline mt-2">
                    Photo by{' '}
                    {item.authorUri ? (
                      <a
                        href={item.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-primary underline hover:text-secondary"
                      >
                        {item.authorName}
                      </a>
                    ) : (
                      item.authorName
                    )}
                  </p>
                )}
              </div>
            </button>
          </article>
        ))}
      </section>

      {/* Editorial CTA Banner */}
      <section className="mt-16 bg-surface-container-low border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary mb-2">
            EXPERIENCE IT IN PERSON
          </p>
          <h2 className="font-display text-[28px] leading-[36px] font-medium text-primary mb-2">
            Reserve Your Courtyard Table
          </h2>
          <p className="text-[16px] leading-[26px] text-on-surface-variant">
            Join us for coastal Sri Lankan classics, wood-fired specialties, and twilight drinks
            along Matara&apos;s historic shoreline.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('reservations')}
            className="whitespace-nowrap shrink-0 bg-primary-container text-on-primary text-[14px] font-semibold tracking-[0.04em] px-6 py-3 rounded-lg hover:bg-primary transition-colors duration-200 cursor-pointer"
          >
            Book a Table
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="whitespace-nowrap shrink-0 border border-primary-container text-primary text-[14px] font-semibold tracking-[0.04em] px-6 py-3 rounded-lg hover:bg-primary-container/5 transition-colors duration-200 cursor-pointer"
          >
            View Our Menu
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close Preview"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-on-primary hover:text-secondary-fixed-dim p-2 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            type="button"
            aria-label="Previous Image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
              );
            }}
            className="absolute left-4 md:left-8 text-on-primary hover:text-secondary-fixed-dim p-2 rounded-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={activeLightboxItem.image}
              alt={activeLightboxItem.alt}
              className="max-h-[75vh] w-auto object-contain rounded-lg border border-outline-variant/30"
            />
            <div className="mt-4 text-center max-w-2xl">
              <h3 className="font-display text-[22px] leading-[30px] font-medium text-on-primary">
                {activeLightboxItem.title}
              </h3>
              <p className="text-[14px] leading-[22px] text-primary-fixed-dim mt-1">
                {activeLightboxItem.caption}
              </p>
              {activeLightboxItem.authorName && (
                <p className="text-[12px] text-secondary-fixed mt-1.5">
                  Photo by{' '}
                  {activeLightboxItem.authorUri ? (
                    <a
                      href={activeLightboxItem.authorUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-secondary-fixed-dim"
                    >
                      {activeLightboxItem.authorName}
                    </a>
                  ) : (
                    activeLightboxItem.authorName
                  )}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            aria-label="Next Image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
            }}
            className="absolute right-4 md:right-8 text-on-primary hover:text-secondary-fixed-dim p-2 rounded-lg transition-colors cursor-pointer"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </main>
  );
};
