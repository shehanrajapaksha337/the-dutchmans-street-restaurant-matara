import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { useGooglePlaceData } from '../context/GooglePlaceContext';
import { getSriLankaStatus } from '../utils/sriLankaTime';
import { SafeImage } from '../components/SafeImage';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '../components/SocialIcons';

const InteractiveMataraMap: React.FC<{
  location: { lat: number; lng: number };
  address: string;
}> = ({ location, address }) => {
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <SafeImage
        src={IMAGES.mataraMap}
        alt="Editorial architectural map of Matara highlighting Court Road near Dutch Fort and the southern coastline"
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <GoogleMap
      style={{ width: '100%', height: '100%' }}
      defaultCenter={location}
      defaultZoom={17}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
    >
      <AdvancedMarker
        ref={markerRef}
        position={location}
        title={RESTAURANT_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#1B3B2B" borderColor="#C59B3B" glyphColor="#F9F4E8" />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-on-surface max-w-[220px]">
            <p className="font-semibold text-[14px] text-primary">{RESTAURANT_INFO.name}</p>
            <p className="text-[12px] text-on-surface-variant mt-0.5">{address}</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const ContactPage: React.FC = () => {
  const placeData = useGooglePlaceData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formFeedback, setFormFeedback] = useState<string | null>(null);
  const [slStatus, setSlStatus] = useState(getSriLankaStatus);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlStatus(getSriLankaStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, subject, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setFormFeedback(
      'Thank you for your note. Our Matara courtyard team will reply shortly.'
    );
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <main>
      {/* Editorial Page Header */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 pt-12 pb-10 md:pt-20 md:pb-16 border-b border-outline-variant">
        <div className="max-w-3xl">
          <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary mb-4">
            MATARA, SRI LANKA
          </p>
          <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-primary mb-6 text-balance">
            Find Us in the Heart of Matara
          </h1>
          <p className="text-[18px] leading-[28px] text-on-surface-variant">
            Nestled along historic Court Road, our brick-and-timber courtyard welcomes you for
            unhurried coastal dining, colonial heritage, and warm Sri Lankan hospitality.
          </p>
        </div>
      </section>

      {/* Two-Column Contact & Inquiry Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6">
              <div>
                <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block mb-2">
                  COURTYARD ADDRESS
                </span>
                <p className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  09, Court Road, Dutch,
                  <br />
                  Matara 81000, Sri Lanka
                </p>
              </div>

              <div className="border-t border-outline-variant pt-5">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block mb-2">
                  RESERVATIONS &amp; INQUIRIES
                </span>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-3 text-[18px] font-semibold text-primary hover:text-secondary transition-colors duration-200 tabular-nums"
                >
                  <Phone className="w-5 h-5 text-secondary" />
                  <span>{RESTAURANT_INFO.phone}</span>
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-primary-container text-on-primary px-6 py-3 rounded-lg text-[14px] font-semibold tracking-[0.04em] border border-transparent hover:bg-primary hover:border-secondary-fixed-dim active:scale-95 transition-all duration-200"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>

              <div className="border-t border-outline-variant pt-5">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block mb-3">
                  FOLLOW US
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={RESTAURANT_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-[13px] font-medium text-primary hover:border-secondary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-[13px] font-medium text-primary hover:border-secondary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <InstagramIcon className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-outline-variant bg-surface text-[13px] font-medium text-primary hover:border-secondary hover:text-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <TikTokIcon className="w-4 h-4" />
                    <span>TikTok</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-4">
                <div>
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block">
                    OPENING HOURS
                  </span>
                  <span className="text-[14px] leading-[22px] text-on-surface-variant tabular-nums">
                    Matara Local Time: {slStatus.weekday}, {slStatus.formattedTime}
                  </span>
                </div>
                <div
                  className={`inline-flex items-center px-3 py-1.5 rounded-lg border text-[12px] font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 ${
                    slStatus.isOpen
                      ? 'border-primary-container/30 bg-primary-fixed/40 text-primary-container'
                      : 'border-on-tertiary-fixed-variant/30 bg-tertiary-fixed/40 text-on-tertiary-fixed-variant'
                  }`}
                >
                  {slStatus.isOpen ? 'Open Now' : 'Closed Now'}
                </div>
              </div>

              <ul className="flex flex-col divide-y divide-outline-variant/60 text-[16px] leading-[26px]">
                <li className="py-3 flex justify-between items-center gap-4">
                  <span className="text-on-surface font-medium">Mon – Thu</span>
                  <span className="text-on-surface-variant tabular-nums">11:00 AM – 9:30 PM</span>
                </li>
                <li className="py-3 flex justify-between items-center gap-4">
                  <span className="text-on-surface font-medium">Friday</span>
                  <span className="text-on-surface-variant tabular-nums">11:00 AM – 10:00 PM</span>
                </li>
                <li className="py-3 flex justify-between items-center gap-4">
                  <span className="text-on-surface font-medium">Sat – Sun</span>
                  <span className="text-on-surface-variant tabular-nums">10:00 AM – 10:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-10">
              <div className="mb-8">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block mb-2">
                  SEND A NOTE
                </span>
                <h2 className="font-display text-[28px] leading-[36px] font-medium text-primary mb-2">
                  Private Dining &amp; General Inquiries
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Planning a courtyard gathering, dietary request, or special celebration? Write to
                  our team and we will respond promptly.
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-lg bg-error-container border border-error text-on-error-container text-[14px]"
                >
                  {formError}
                </div>
              )}

              <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-[14px] font-semibold tracking-[0.04em] text-on-surface"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-[14px] font-semibold tracking-[0.04em] text-on-surface"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-subject"
                    className="text-[14px] font-semibold tracking-[0.04em] text-on-surface"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Table reservation, private event, or inquiry"
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-[14px] font-semibold tracking-[0.04em] text-on-surface"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can make your visit memorable..."
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-primary-container text-on-primary px-8 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] border border-transparent hover:bg-primary hover:border-secondary-fixed-dim active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {formFeedback && (
                    <p
                      role="status"
                      className="text-[14px] leading-[22px] text-primary-container font-medium"
                    >
                      {formFeedback}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Map Section */}
      <section className="w-full border-t border-outline-variant bg-surface-container-low">
        <div className="relative w-full h-[420px] md:h-[500px] overflow-hidden">
          {placeData.hasMapsKey ? (
            <InteractiveMataraMap
              location={placeData.location}
              address={placeData.formattedAddress ?? RESTAURANT_INFO.address}
            />
          ) : (
            <SafeImage
              src={IMAGES.mataraMap}
              alt="Editorial architectural map of Matara highlighting Court Road near Dutch Fort and the southern coastline"
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 max-w-7xl mx-auto px-4 md:px-16 flex items-end pb-8 md:pb-12 pointer-events-none">
            <div className="pointer-events-auto bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant rounded-lg p-5 md:p-6 max-w-md w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary mt-0.5 shrink-0" />
                <div>
                  <p className="font-display text-[20px] leading-[26px] font-medium text-primary">
                    {RESTAURANT_INFO.name}
                  </p>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {placeData.formattedAddress ?? '09, Court Road, Dutch, Matara 81000'}
                  </p>
                </div>
              </div>
              <a
                href={placeData.googleMapsUri ?? RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary-container text-on-primary px-5 py-2.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] hover:bg-primary transition-colors duration-200"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
