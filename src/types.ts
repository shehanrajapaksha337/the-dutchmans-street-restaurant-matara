export type PageRoute = 'home' | 'about' | 'menu' | 'gallery' | 'reservations' | 'contact';

export type MenuCategoryId =
  | 'bite-on-side'
  | 'quesadilla'
  | 'coffee'
  | 'pizza'
  | 'fresh-juices'
  | 'rice'
  | 'iced-tea'
  | 'singapore-noodles'
  | 'pasta'
  | 'shakes'
  | 'salads'
  | 'nibbles'
  | 'kids-corner'
  | 'burgers'
  | 'mains'
  | 'focaccia'
  | 'srilankan'
  | 'mocktails'
  | 'pasta-kottu'
  | 'open-sandwich'
  | 'floaters'
  | 'healthy-bowl'
  | 'dessert'
  | 'thai-curry'
  | 'soups'
  | 'indian-flavours';

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  tags: string[];
  category: MenuCategoryId;
  image: string;
}

export interface HomeMenuPreviewItem {
  name: string;
  price: string;
  desc: string;
  tag: string;
  image: string;
}

export interface HomeMenuPreviewCategory {
  id: MenuCategoryId;
  label: string;
  items: HomeMenuPreviewItem[];
}

export interface MenuCategorySection {
  id: MenuCategoryId;
  indexLabel: string;
  title: string;
  subtitle: string;
  featured?: {
    kicker: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    position: 'left' | 'right';
  };
  items: MenuItem[];
}

export type GalleryCategory = 'exterior' | 'interior' | 'dining' | 'evening' | 'google-maps';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  categoryLabel: string;
  categories: GalleryCategory[];
  image: string;
  alt: string;
}

export type ReviewTopicCategory =
  | 'beach view'
  | 'beach access'
  | 'brownie'
  | 'outdoor seating'
  | 'crab curry'
  | 'sea view'
  | 'Spaghetti Alla Carbonara'
  | 'bbq chicken burger'
  | 'live music'
  | 'Seafood Pizza';

export type ReviewFilterCategory = 'all' | ReviewTopicCategory;

export interface GuestReview {
  id: string;
  author: string;
  authorUri?: string;
  authorPhotoUri?: string;
  googleMapsUri?: string;
  source: string;
  rating: number;
  dateLabel: string;
  quote: string;
  categories: ReviewTopicCategory[];
  photos?: string[];
}

export interface GooglePlacePhoto {
  id: string;
  uri: string;
  thumbnailUri: string;
  authorName: string;
  authorUri?: string;
  googleMapsUri?: string;
}
