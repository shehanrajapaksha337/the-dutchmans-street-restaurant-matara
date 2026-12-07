import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImagePlus,
  PenLine,
  Star,
  StarHalf,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GuestReview,
  ReviewFilterCategory,
  ReviewTopicCategory,
} from '../types';
import {
  GUEST_REVIEWS,
  RESTAURANT_INFO,
  REVIEW_CATEGORY_METADATA,
} from '../data/restaurantData';
import { useGooglePlaceData } from '../context/GooglePlaceContext';
import { SafeImage } from './SafeImage';

const REVIEWS_STORAGE_KEY = 'dutchmans_customer_reviews_v1';
const REVIEWS_PER_PAGE = 3;
const MAX_UPLOAD_PHOTOS = 4;

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

function loadSavedReviews(): GuestReview[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const ReviewsSection: React.FC = () => {
  const placeData = useGooglePlaceData();
  const [customerReviews, setCustomerReviews] = useState<GuestReview[]>(loadSavedReviews);
  const [selectedCategory, setSelectedCategory] = useState<ReviewFilterCategory>('all');
  const [reviewPage, setReviewPage] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  // Modal & lightbox state
  const [writeOpen, setWriteOpen] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<{
    src: string;
    alt: string;
    authorName?: string;
    authorUri?: string;
  } | null>(null);
  const [submitBanner, setSubmitBanner] = useState<string | null>(null);

  // Review form state
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [selectedFormCategories, setSelectedFormCategories] = useState<ReviewTopicCategory[]>([
    'beach view',
    'outdoor seating',
  ]);
  const [quoteText, setQuoteText] = useState('');
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const allReviews = useMemo(
    () => [...customerReviews, ...placeData.reviews, ...GUEST_REVIEWS],
    [customerReviews, placeData.reviews]
  );

  const displayRating = placeData.rating ? placeData.rating.toFixed(1) : RESTAURANT_INFO.rating;
  const displayReviewCount = placeData.userRatingCount
    ? placeData.userRatingCount.toLocaleString()
    : RESTAURANT_INFO.reviewCount;

  const categoryCounts = useMemo(() => {
    const counts: Record<ReviewTopicCategory, number> = {} as Record<
      ReviewTopicCategory,
      number
    >;
    REVIEW_CATEGORY_METADATA.forEach((cat) => {
      const added = customerReviews.filter((rev) => rev.categories.includes(cat.id)).length;
      counts[cat.id] = cat.baseCount + added;
    });
    return counts;
  }, [customerReviews]);

  const filteredReviews = useMemo(() => {
    if (selectedCategory === 'all') return allReviews;
    return allReviews.filter((review) => review.categories.includes(selectedCategory));
  }, [allReviews, selectedCategory]);

  const totalReviewPages = Math.max(1, Math.ceil(filteredReviews.length / REVIEWS_PER_PAGE));

  useEffect(() => {
    setReviewPage(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (reviewsPaused || writeOpen || photoPreview || totalReviewPages <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(() => {
      setReviewPage((prev) => (prev + 1) % totalReviewPages);
    }, 5000);

    return () => clearInterval(timer);
  }, [reviewsPaused, writeOpen, photoPreview, totalReviewPages]);

  const safePage = reviewPage >= totalReviewPages ? 0 : reviewPage;
  const visibleReviews = filteredReviews.slice(
    safePage * REVIEWS_PER_PAGE,
    safePage * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
  );

  const toggleFormCategory = (cat: ReviewTopicCategory) => {
    setSelectedFormCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = MAX_UPLOAD_PHOTOS - uploadedPhotos.length;
    const filesToProcess = files.slice(0, Math.max(0, remainingSlots));
    if (filesToProcess.length === 0) {
      setFormError(`You can attach up to ${MAX_UPLOAD_PHOTOS} photos per review.`);
      return;
    }

    setUploadBusy(true);
    setFormError(null);
    try {
      const compressed = await Promise.all(filesToProcess.map(compressImageFile));
      setUploadedPhotos((prev) => [...prev, ...compressed].slice(0, MAX_UPLOAD_PHOTOS));
    } catch {
      setFormError('One or more selected photos could not be processed. Please try JPG or PNG files.');
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = authorName.trim();
    const cleanQuote = quoteText.trim();

    if (!cleanName || !cleanQuote) {
      setFormError('Please enter your name and your review.');
      return;
    }

    const categoriesToSave: ReviewTopicCategory[] =
      selectedFormCategories.length > 0 ? selectedFormCategories : ['outdoor seating'];

    const formattedQuote =
      cleanQuote.startsWith('"') && cleanQuote.endsWith('"') ? cleanQuote : `"${cleanQuote}"`;

    const newReview: GuestReview = {
      id: `guest-${Date.now()}`,
      author: cleanName,
      source: 'Guest Review',
      rating,
      dateLabel: 'Just now',
      quote: formattedQuote,
      categories: categoriesToSave,
      photos: uploadedPhotos.length > 0 ? uploadedPhotos : undefined,
    };

    const nextCustomerReviews = [newReview, ...customerReviews];
    setCustomerReviews(nextCustomerReviews);
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(nextCustomerReviews));
    } catch {
      // Keep in-memory state if storage quota is exceeded
    }

    setAuthorName('');
    setRating(5);
    setSelectedFormCategories(['beach view', 'outdoor seating']);
    setQuoteText('');
    setUploadedPhotos([]);
    setFormError(null);
    setWriteOpen(false);
    setSelectedCategory('all');
    setReviewPage(0);
    setSubmitBanner(`Thank you, ${cleanName}! Your review is now live on the page.`);
  };

  return (
    <section id="reviews" className="py-20 md:py-28 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="space-y-3">
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary">
              GUEST EXPERIENCES
            </p>
            <h2 className="font-display text-[28px] leading-[36px] md:text-[40px] md:leading-[48px] font-medium tracking-[-0.01em] text-primary text-balance">
              Loved by Our Guests
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-4 bg-surface-container-low border border-outline-variant px-5 py-3.5 rounded-lg">
              <div>
                <div className="font-display text-[26px] leading-[32px] font-medium text-primary tabular-nums">
                  {displayRating} / 5
                </div>
                <div className="text-[11px] font-medium tracking-[0.06em] text-on-surface-variant tabular-nums">
                  {displayReviewCount} Google Reviews
                </div>
              </div>
              <div
                className="flex items-center gap-0.5 text-secondary"
                aria-label={`${displayRating} out of 5 stars`}
              >
                <Star className="w-5 h-5 fill-secondary" />
                <Star className="w-5 h-5 fill-secondary" />
                <Star className="w-5 h-5 fill-secondary" />
                <Star className="w-5 h-5 fill-secondary" />
                <StarHalf className="w-5 h-5 fill-secondary" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setWriteOpen(true);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-primary-container text-on-primary hover:bg-primary px-6 py-4 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors cursor-pointer"
            >
              <PenLine className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Submission Success Feedback */}
        {submitBanner && (
          <div
            role="status"
            className="mb-8 p-4 rounded-lg bg-primary-fixed/40 border border-primary-container text-primary flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5 text-[14px] font-medium">
              <CheckCircle2 className="w-5 h-5 text-primary-container shrink-0" />
              <span>{submitBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setSubmitBanner(null)}
              aria-label="Dismiss message"
              className="p-1 text-on-surface-variant hover:text-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Categorized Review Filter Bar (matching Google Maps review topics) */}
        <div className="mb-10 pb-4 border-b border-outline-variant/60">
          <div
            role="tablist"
            aria-label="Filter guest reviews by dish or atmosphere"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-lg text-[13px] font-semibold border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-primary-container text-on-primary border-primary-container'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:border-secondary hover:text-primary'
              }`}
            >
              All
            </button>
            {REVIEW_CATEGORY_METADATA.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13px] font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container text-on-primary border-primary-container'
                      : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:border-secondary hover:text-primary'
                  }`}
                >
                  <span>{cat.id}</span>
                  <span
                    className={`tabular-nums text-[12px] ${
                      isSelected ? 'text-secondary-fixed-dim' : 'text-outline'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Auto-Rotating Review Cards */}
        <div
          onMouseEnter={() => setReviewsPaused(true)}
          onMouseLeave={() => setReviewsPaused(false)}
          onFocusCapture={() => setReviewsPaused(true)}
          onBlurCapture={() => setReviewsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${safePage}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-surface-container-low border border-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-secondary"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating ? 'fill-secondary text-secondary' : 'text-outline-variant'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium tracking-[0.04em] text-outline">
                        {review.dateLabel}
                      </span>
                    </div>

                    <p className="text-[15px] leading-[24px] text-on-surface-variant">
                      {review.quote}
                    </p>

                    {review.photos && review.photos.length > 0 && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {review.photos.slice(0, 4).map((photoSrc, photoIdx) => (
                          <button
                            key={photoIdx}
                            type="button"
                            onClick={() =>
                              setPhotoPreview({
                                src: photoSrc,
                                alt: `${review.author} review photo`,
                              })
                            }
                            className="group relative aspect-[4/3] rounded overflow-hidden border border-outline-variant/60 bg-surface cursor-pointer"
                            aria-label={`Open photo from ${review.author}'s review`}
                          >
                            <SafeImage
                              src={photoSrc}
                              alt={`Photo from ${review.author}'s visit to The Dutchman's Street`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-outline-variant">
                    <p className="text-[11px] font-medium tracking-[0.04em] text-outline">
                      {review.categories.join(' · ')}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {review.authorPhotoUri && (
                          <img
                            src={review.authorPhotoUri}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-6 h-6 rounded-full object-cover shrink-0 border border-outline-variant"
                          />
                        )}
                        {review.authorUri ? (
                          <a
                            href={review.authorUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[14px] font-semibold tracking-[0.04em] text-primary hover:text-secondary truncate"
                          >
                            {review.author}
                          </a>
                        ) : (
                          <span className="text-[14px] font-semibold tracking-[0.04em] text-primary truncate">
                            {review.author}
                          </span>
                        )}
                      </div>
                      {review.googleMapsUri ? (
                        <a
                          href={review.googleMapsUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-medium tracking-[0.06em] text-secondary hover:underline shrink-0"
                        >
                          {review.source}
                        </a>
                      ) : (
                        <span className="text-[11px] font-medium tracking-[0.06em] text-secondary shrink-0">
                          {review.source}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {totalReviewPages > 1 && (
            <div className="flex items-center justify-center gap-4 mb-10">
              <button
                type="button"
                aria-label="Previous guest reviews"
                onClick={() =>
                  setReviewPage((prev) => (prev - 1 + totalReviewPages) % totalReviewPages)
                }
                className="p-2 rounded-lg border border-outline-variant text-primary hover:border-secondary hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
                {Array.from({ length: totalReviewPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={safePage === idx}
                    aria-label={`Show reviews set ${idx + 1}`}
                    onClick={() => setReviewPage(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      safePage === idx
                        ? 'w-7 bg-primary-container'
                        : 'w-2 bg-outline-variant hover:bg-secondary'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next guest reviews"
                onClick={() => setReviewPage((prev) => (prev + 1) % totalReviewPages)}
                className="p-2 rounded-lg border border-outline-variant text-primary hover:border-secondary hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Live Google Maps Photos Strip (when available from Places API) */}
        {placeData.photos.length > 0 && (
          <div className="mb-12 pt-8 border-t border-outline-variant/60">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary">
                  GOOGLE MAPS GALLERY
                </p>
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Guest &amp; Courtyard Photos from Google Maps
                </h3>
              </div>
              <a
                href={placeData.googleMapsUri ?? RESTAURANT_INFO.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
              >
                <span>View all photos on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {placeData.photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-surface-container-low border border-outline-variant rounded-lg overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoPreview({
                        src: photo.uri,
                        alt: `The Dutchman's Street photo by ${photo.authorName}`,
                        authorName: photo.authorName,
                        authorUri: photo.authorUri,
                      })
                    }
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-surface cursor-pointer"
                    aria-label={`Open Google Maps photo by ${photo.authorName}`}
                  >
                    <img
                      src={photo.thumbnailUri}
                      alt={`The Dutchman's Street photo by ${photo.authorName}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                  <div className="px-2.5 py-1.5 text-[11px] text-on-surface-variant truncate border-t border-outline-variant/40">
                    {photo.authorUri ? (
                      <a
                        href={photo.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-secondary transition-colors"
                      >
                        Photo by {photo.authorName}
                      </a>
                    ) : (
                      <span>Photo by {photo.authorName}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={RESTAURANT_INFO.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-primary-container text-primary-container hover:bg-primary-container hover:text-on-primary px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors duration-200"
          >
            <span>See All {displayReviewCount} Reviews on Google Maps</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setWriteOpen(true);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-surface-container-low border border-outline-variant text-primary hover:border-secondary px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer"
          >
            <Camera className="w-4 h-4 text-secondary" />
            <span>Share Your Review &amp; Photos</span>
          </button>
        </div>
      </div>

      {/* Write a Review & Upload Photos Modal */}
      {writeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-title"
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setWriteOpen(false)}
        >
          <div
            className="bg-surface border border-outline-variant rounded-lg max-w-xl w-full p-6 md:p-8 space-y-5 my-8 text-on-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.08em] text-secondary">
                  GUESTBOOK &amp; PHOTOS
                </p>
                <h3
                  id="write-review-title"
                  className="font-display text-[24px] leading-[32px] font-medium text-primary"
                >
                  Share Your Dining Experience
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close review modal"
                onClick={() => setWriteOpen(false)}
                className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-error-container border border-error text-on-error-container text-[14px]"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="review-author"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Nethmi Perera"
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-2.5 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2">
                    Your Rating *
                  </span>
                  <div className="flex items-center gap-1.5 py-2">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        aria-label={`Rate ${starVal} star${starVal > 1 ? 's' : ''}`}
                        onClick={() => setRating(starVal)}
                        className="p-1 cursor-pointer transition-transform active:scale-90"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            starVal <= rating
                              ? 'fill-secondary text-secondary'
                              : 'text-outline-variant'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-[13px] font-medium text-on-surface-variant tabular-nums">
                      {rating}.0 / 5
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2">
                  Select Highlight Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {REVIEW_CATEGORY_METADATA.map((cat) => {
                    const active = selectedFormCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleFormCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary-container text-on-primary border-primary-container'
                            : 'bg-surface-container-low text-on-surface-variant border-outline-variant hover:border-secondary'
                        }`}
                      >
                        {cat.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-quote"
                  className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                >
                  Your Review *
                </label>
                <textarea
                  id="review-quote"
                  rows={3}
                  required
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                  placeholder="Tell future guests about your favourite dish, the coastal breeze, or the live music..."
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-2.5 text-[15px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2">
                  Add Photos (up to {MAX_UPLOAD_PHOTOS})
                </span>
                <label className="flex items-center justify-center gap-2.5 border border-dashed border-outline-variant hover:border-secondary bg-surface-container-low rounded-lg px-4 py-4 cursor-pointer transition-colors">
                  <ImagePlus className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-[14px] font-medium text-on-surface-variant">
                    {uploadBusy
                      ? 'Preparing photos...'
                      : 'Choose food or courtyard photos from your device'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadBusy || uploadedPhotos.length >= MAX_UPLOAD_PHOTOS}
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                </label>

                {uploadedPhotos.length > 0 && (
                  <div className="grid grid-cols-4 gap-3 mt-3">
                    {uploadedPhotos.map((src, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-[4/3] rounded overflow-hidden border border-outline-variant"
                      >
                        <img
                          src={src}
                          alt={`Selected upload ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label={`Remove photo ${idx + 1}`}
                          onClick={() =>
                            setUploadedPhotos((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="absolute top-1 right-1 bg-primary/85 text-on-primary rounded p-0.5 hover:bg-primary cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setWriteOpen(false)}
                  className="px-5 py-2.5 rounded-lg border border-outline-variant text-[14px] font-semibold text-on-surface-variant hover:text-primary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadBusy}
                  className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold tracking-[0.04em] hover:bg-primary transition-colors cursor-pointer disabled:opacity-60"
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Lightbox */}
      {photoPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Review Photo Preview"
          className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setPhotoPreview(null)}
        >
          <button
            type="button"
            aria-label="Close photo preview"
            onClick={() => setPhotoPreview(null)}
            className="absolute top-6 right-6 text-on-primary hover:text-secondary-fixed-dim p-2 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-7 h-7" />
          </button>
          <div
            className="max-w-4xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={photoPreview.src}
              alt={photoPreview.alt}
              className="max-h-[78vh] w-auto object-contain rounded-lg border border-outline-variant/40"
            />
            {photoPreview.authorName && (
              <p className="text-[13px] text-primary-fixed-dim">
                Photo on Google Maps by{' '}
                {photoPreview.authorUri ? (
                  <a
                    href={photoPreview.authorUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-fixed underline hover:text-secondary-fixed-dim"
                  >
                    {photoPreview.authorName}
                  </a>
                ) : (
                  <span className="text-secondary-fixed">{photoPreview.authorName}</span>
                )}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
