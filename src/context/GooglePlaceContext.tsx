/// <reference types="google.maps" />
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { GooglePlacePhoto, GuestReview, ReviewTopicCategory } from '../types';

export const DUTCHMANS_LOCATION = {
  lat: 5.9439708,
  lng: 80.5459418,
};

interface GooglePlaceState {
  isLoading: boolean;
  hasMapsKey: boolean;
  error: string | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsUri: string | null;
  location: { lat: number; lng: number };
  formattedAddress: string | null;
  reviews: GuestReview[];
  photos: GooglePlacePhoto[];
  retry: () => void;
}

const DEFAULT_STATE: GooglePlaceState = {
  isLoading: false,
  hasMapsKey: false,
  error: null,
  rating: null,
  userRatingCount: null,
  googleMapsUri: null,
  location: DUTCHMANS_LOCATION,
  formattedAddress: null,
  reviews: [],
  photos: [],
  retry: () => {},
};

const GooglePlaceContext = createContext<GooglePlaceState>(DEFAULT_STATE);

function categorizeReviewText(text: string): ReviewTopicCategory[] {
  const lower = text.toLowerCase();
  const categories: ReviewTopicCategory[] = [];

  if (lower.includes('beach view') || lower.includes('beachfront') || lower.includes('beach')) {
    categories.push('beach view');
  }
  if (lower.includes('beach access') || lower.includes('direct beach')) {
    categories.push('beach access');
  }
  if (lower.includes('brownie')) {
    categories.push('brownie');
  }
  if (
    lower.includes('outdoor') ||
    lower.includes('courtyard') ||
    lower.includes('garden') ||
    lower.includes('open air') ||
    lower.includes('open-air') ||
    lower.includes('outside')
  ) {
    categories.push('outdoor seating');
  }
  if (lower.includes('crab')) {
    categories.push('crab curry');
  }
  if (lower.includes('sea view') || lower.includes('ocean') || lower.includes('sea breeze')) {
    categories.push('sea view');
  }
  if (lower.includes('carbonara') || lower.includes('spaghetti') || lower.includes('pasta')) {
    categories.push('Spaghetti Alla Carbonara');
  }
  if (lower.includes('burger')) {
    categories.push('bbq chicken burger');
  }
  if (lower.includes('live music') || lower.includes('music') || lower.includes('acoustic')) {
    categories.push('live music');
  }
  if (lower.includes('pizza')) {
    categories.push('Seafood Pizza');
  }

  if (categories.length === 0) {
    categories.push('beach view', 'outdoor seating');
  }
  return categories;
}

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('429')
  );
}

const REQUEST_KEY = 'dutchmans-street-matara-place-v1';

const GooglePlaceProviderWithMaps: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const placesLib = useMapsLibrary('places');
  const [state, setState] = useState<Omit<GooglePlaceState, 'retry'>>({
    isLoading: true,
    hasMapsKey: true,
    error: null,
    rating: null,
    userRatingCount: null,
    googleMapsUri: null,
    location: DUTCHMANS_LOCATION,
    formattedAddress: null,
    reviews: [],
    photos: [],
  });

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<void>;
  } | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const fetchPlaceDetails = useCallback(async () => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === REQUEST_KEY) return;

    if (inFlightRef.current && inFlightRef.current.key === REQUEST_KEY) {
      await inFlightRef.current.promise;
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    const run = async () => {
      try {
        const searchRequest: google.maps.places.SearchByTextRequest = {
          textQuery: "The Dutchman's Street, 9 Court Rd, Matara, Sri Lanka",
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'userRatingCount',
            'googleMapsURI',
            'reviews',
            'photos',
          ],
          locationBias: {
            center: DUTCHMANS_LOCATION,
            radius: 500,
          },
          maxResultCount: 1,
        };

        const { places } = await placesLib.Place.searchByText(searchRequest);
        lastFetchedKeyRef.current = REQUEST_KEY;

        const place = places?.[0];
        if (!place) {
          if (mountedRef.current) {
            setState((prev) => ({
              ...prev,
              isLoading: false,
              error: null,
            }));
          }
          return;
        }

        const mappedReviews: GuestReview[] = (place.reviews ?? [])
          .filter((rev) => Boolean(rev.text || rev.originalText))
          .map((rev, idx) => {
            const rawText = (rev.text ?? rev.originalText ?? '').trim();
            const quoted =
              rawText.startsWith('"') && rawText.endsWith('"') ? rawText : `"${rawText}"`;
            return {
              id: `gmp-review-${idx}-${rev.authorAttribution?.displayName ?? 'guest'}`,
              author: rev.authorAttribution?.displayName ?? 'Google Guest',
              authorUri: rev.authorAttribution?.uri ?? undefined,
              authorPhotoUri: rev.authorAttribution?.photoURI ?? undefined,
              googleMapsUri: rev.googleMapsURI ?? place.googleMapsURI ?? undefined,
              source: 'Google Maps Live',
              rating: rev.rating ?? 5,
              dateLabel: rev.relativePublishTimeDescription ?? 'Google Maps',
              quote: quoted,
              categories: categorizeReviewText(rawText),
            };
          });

        const mappedPhotos: GooglePlacePhoto[] = (place.photos ?? [])
          .slice(0, 10)
          .map((photo, idx) => {
            const attribution = photo.authorAttributions?.[0];
            return {
              id: `gmp-photo-${idx}`,
              uri: photo.getURI({ maxWidth: 1000 }),
              thumbnailUri: photo.getURI({ maxWidth: 640 }),
              authorName: attribution?.displayName ?? 'Google Maps Contributor',
              authorUri: attribution?.uri ?? undefined,
              googleMapsUri: photo.googleMapsURI ?? place.googleMapsURI ?? undefined,
            };
          });

        const loc = place.location
          ? { lat: place.location.lat(), lng: place.location.lng() }
          : DUTCHMANS_LOCATION;

        if (mountedRef.current) {
          setState({
            isLoading: false,
            hasMapsKey: true,
            error: null,
            rating: place.rating ?? null,
            userRatingCount: place.userRatingCount ?? null,
            googleMapsUri: place.googleMapsURI ?? null,
            location: loc,
            formattedAddress: place.formattedAddress ?? null,
            reviews: mappedReviews,
            photos: mappedPhotos,
          });
        }
      } catch (err: unknown) {
        // Latch on failure so identical inputs never auto-retry in a loop
        lastFetchedKeyRef.current = REQUEST_KEY;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (mountedRef.current) {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error:
              err instanceof Error
                ? err.message
                : 'Unable to load live Google Maps reviews right now.',
          }));
        }
      } finally {
        inFlightRef.current = null;
      }
    };

    const promise = run();
    inFlightRef.current = { key: REQUEST_KEY, promise };
    await promise;
  }, [placesLib]);

  useEffect(() => {
    if (!placesLib) return;
    void fetchPlaceDetails();
  }, [placesLib, fetchPlaceDetails]);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    void fetchPlaceDetails();
  }, [fetchPlaceDetails]);

  return (
    <GooglePlaceContext.Provider value={{ ...state, retry }}>
      {children}
    </GooglePlaceContext.Provider>
  );
};

export const GooglePlaceProvider: React.FC<{
  hasMapsKey: boolean;
  children: React.ReactNode;
}> = ({ hasMapsKey, children }) => {
  if (!hasMapsKey) {
    return (
      <GooglePlaceContext.Provider value={DEFAULT_STATE}>{children}</GooglePlaceContext.Provider>
    );
  }
  return <GooglePlaceProviderWithMaps>{children}</GooglePlaceProviderWithMaps>;
};

export function useGooglePlaceData(): GooglePlaceState {
  return useContext(GooglePlaceContext);
}
