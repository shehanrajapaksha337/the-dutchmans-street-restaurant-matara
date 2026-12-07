import React, { useEffect, useState } from 'react';
import { CalendarCheck, Clock, MailCheck, Phone, Utensils, X } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { getSriLankaStatus, getTodayIsoDate } from '../utils/sriLankaTime';
import { SafeImage } from '../components/SafeImage';

export const ReservationPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState(getTodayIsoDate);
  const [time, setTime] = useState('7:30 PM');
  const [requests, setRequests] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationSummary, setConfirmationSummary] = useState<string | null>(null);
  const [slStatus, setSlStatus] = useState(getSriLankaStatus);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlStatus(getSriLankaStatus());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !date) {
      setErrorMsg('Please complete all required reservation fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg(null);
    setConfirmationSummary(
      `Thank you, ${trimmedName}. We have noted your request for ${guests} on ${date} at ${time}.`
    );
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary-container text-on-primary py-14 md:py-20 border-b border-secondary-fixed-dim/30">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-secondary-fixed-dim/40 bg-primary/40 text-secondary-fixed-dim text-[12px] font-semibold tracking-[0.08em] mb-5">
              <Utensils className="w-3.5 h-3.5" />
              <span>MATARA, SRI LANKA</span>
            </div>
            <h1 className="font-display text-[36px] leading-[44px] md:text-[56px] md:leading-[64px] font-semibold tracking-[-0.02em] text-on-primary mb-4 text-balance">
              Reserve Your Perfect Moment
            </h1>
            <p className="text-[18px] leading-[28px] text-primary-fixed-dim max-w-2xl">
              Experience coastal twilight dining beneath wrought-iron lanterns and swaying palms in
              our historic Matara courtyard.
            </p>
          </div>
        </div>
      </section>

      {/* Main Reservation Two-Column Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Reservation Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-10">
            <div className="border-b border-outline-variant pb-6 mb-8">
              <h2 className="font-display text-[28px] leading-[36px] font-medium text-primary mb-2">
                Table Reservation Request
              </h2>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Complete the details below to request your preferred dining time. Our team will
                reach out to confirm availability.
              </p>
            </div>

            {confirmationSummary && (
              <div
                role="status"
                aria-live="polite"
                className="mb-8 p-5 rounded-lg bg-primary-fixed/40 border border-primary-container text-primary"
              >
                <div className="flex items-start gap-3">
                  <MailCheck className="w-5 h-5 text-primary-container mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-[16px] font-semibold text-primary mb-1">
                      Reservation Request Received — Our team will confirm your table shortly
                    </p>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {confirmationSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={() => setConfirmationSummary(null)}
                    className="text-on-surface-variant hover:text-primary p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-error-container border border-error text-on-error-container text-[14px]"
              >
                {errorMsg}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kasun@example.com"
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+94 77 123 4567"
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guests"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Number of Guests *
                  </label>
                  <select
                    id="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5 Guests">5 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="7+ Guests (Group)">7+ Guests (Group)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Reservation Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={getTodayIsoDate()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors tabular-nums"
                  >
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="1:30 PM">1:30 PM</option>
                    <option value="5:30 PM">5:30 PM</option>
                    <option value="6:30 PM">6:30 PM</option>
                    <option value="7:30 PM">7:30 PM</option>
                    <option value="8:30 PM">8:30 PM</option>
                    <option value="9:00 PM">9:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="special-requests"
                  className="block text-[12px] font-semibold tracking-[0.08em] text-on-surface mb-2"
                >
                  Special Requests
                </label>
                <textarea
                  id="special-requests"
                  rows={3}
                  value={requests}
                  onChange={(e) => setRequests(e.target.value)}
                  placeholder="Dietary preferences, courtyard seating, anniversary celebration..."
                  className="w-full bg-surface-bright border border-outline-variant rounded-lg px-4 py-3 text-[16px] leading-[26px] text-on-surface placeholder:text-outline focus:border-primary-container focus:ring-1 focus:ring-primary-container focus:outline-none transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-primary-container text-on-primary px-6 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] border border-primary-container hover:bg-primary hover:border-secondary-fixed-dim transition-all duration-200 active:scale-95 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Request a Reservation</span>
                </button>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 bg-transparent text-primary-container px-6 py-3.5 rounded-lg text-[14px] font-semibold tracking-[0.04em] border border-primary-container hover:bg-surface-container-low transition-all duration-200 active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call to Book</span>
                </a>
              </div>

              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Prefer to speak with our host? Call us directly at{' '}
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="text-secondary font-medium hover:underline tabular-nums"
                >
                  {RESTAURANT_INFO.phone}
                </a>
                .
              </p>
            </form>
          </div>

          {/* Right Column: Opening Hours, Live Status & Atmosphere Preview */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="bg-surface-container-low border border-outline-variant rounded-lg p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-outline-variant pb-4 mb-6">
                <h3 className="font-display text-[22px] leading-[30px] font-medium text-primary">
                  Opening Hours
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[12px] font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 ${
                    slStatus.isOpen
                      ? 'border-primary-container/30 bg-primary-fixed/50 text-primary'
                      : 'border-on-tertiary-fixed-variant/30 bg-tertiary-fixed/50 text-on-tertiary-fixed-variant'
                  }`}
                >
                  {slStatus.isOpen ? 'Open Now' : 'Closed Now'}
                </span>
              </div>

              <dl className="divide-y divide-outline-variant/60 text-[16px] leading-[26px]">
                <div className="py-3 flex justify-between items-center gap-4">
                  <dt className="text-on-surface font-medium">Mon – Thu</dt>
                  <dd className="text-on-surface-variant tabular-nums">11:00 AM – 9:30 PM</dd>
                </div>
                <div className="py-3 flex justify-between items-center gap-4">
                  <dt className="text-on-surface font-medium">Friday</dt>
                  <dd className="text-on-surface-variant tabular-nums">11:00 AM – 10:00 PM</dd>
                </div>
                <div className="py-3 flex justify-between items-center gap-4">
                  <dt className="text-on-surface font-medium">Sat – Sun</dt>
                  <dd className="text-on-surface-variant tabular-nums">10:00 AM – 10:00 PM</dd>
                </div>
              </dl>

              <p className="mt-4 pt-3 border-t border-outline-variant/60 text-[14px] leading-[22px] text-on-surface-variant flex items-center gap-2 tabular-nums">
                <Clock className="w-4 h-4 text-secondary shrink-0" />
                <span>Sri Lanka Time: {slStatus.formattedTime}</span>
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                <SafeImage
                  src={IMAGES.twilightLounge}
                  alt="Evening courtyard dining atmosphere at The Dutchman's Street"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[12px] font-semibold tracking-[0.08em] text-secondary block mb-1">
                  COURTYARD &amp; VERANDA
                </span>
                <h4 className="font-display text-[22px] leading-[30px] font-medium text-primary mb-2">
                  Coastal Twilight Dining
                </h4>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Set along cobblestone pathways and warm string lights, our open-air courtyard
                  welcomes intimate dinners and celebratory gatherings alike.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};
