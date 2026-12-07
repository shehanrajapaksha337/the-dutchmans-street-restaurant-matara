import React, { useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { PageRoute } from '../types';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { FacebookIcon, InstagramIcon, TikTokIcon } from './SocialIcons';

interface FooterProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ activePage, onNavigate }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const footerLinks: { label: string; page: PageRoute; sectionId?: string }[] = [
    { label: 'Home', page: 'home', sectionId: 'home' },
    { label: 'Our Story', page: 'about' },
    { label: 'Menu', page: 'menu' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Reviews', page: 'home', sectionId: 'reviews' },
    { label: 'Contact', page: 'contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-primary-container text-on-primary border-t border-outline-variant">
        <div className="w-full max-w-7xl mx-auto px-4 md:px-16 py-12 flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={IMAGES.logo}
                  alt="The Dutchman's Street Logo"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover shrink-0 border border-secondary-fixed-dim/50"
                />
                <span className="font-display text-[20px] font-semibold text-on-primary tracking-tight">
                  The Dutchman&apos;s Street
                </span>
              </div>
              <p className="text-[14px] leading-[22px] text-primary-fixed-dim">
                {RESTAURANT_INFO.address}
              </p>
              <p className="text-[14px] leading-[22px] text-primary-fixed-dim">
                Phone:{' '}
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-secondary-fixed transition-colors"
                >
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-3 items-center"
            >
              {footerLinks.map((link) => {
                const isActive = link.label !== 'Reviews' && activePage === link.page;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => onNavigate(link.page, link.sectionId)}
                    className={`transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-secondary-fixed-dim text-[14px] font-semibold tracking-[0.04em] hover:text-secondary-fixed'
                        : 'text-primary-fixed-dim text-[14px] leading-[22px] hover:text-secondary-fixed'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-primary-fixed-dim text-[14px] leading-[22px] hover:text-secondary-fixed transition-colors duration-200 cursor-pointer"
              >
                Privacy Policy
              </button>
            </nav>

            <div className="md:col-span-3 flex flex-wrap md:justify-end items-center gap-2.5">
              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Dutchman's Street on Facebook"
                className="p-2.5 rounded-lg border border-on-primary-fixed-variant text-primary-fixed-dim hover:text-secondary-fixed hover:border-secondary-fixed transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Dutchman's Street on Instagram"
                className="p-2.5 rounded-lg border border-on-primary-fixed-variant text-primary-fixed-dim hover:text-secondary-fixed hover:border-secondary-fixed transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Dutchman's Street on TikTok"
                className="p-2.5 rounded-lg border border-on-primary-fixed-variant text-primary-fixed-dim hover:text-secondary-fixed hover:border-secondary-fixed transition-colors"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-on-primary-fixed-variant text-primary-fixed-dim hover:text-secondary-fixed hover:border-secondary-fixed text-[12px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-on-primary-fixed-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-[14px] leading-[22px] text-primary-fixed-dim">
              Copyright © 2026 The Dutchman&apos;s Street. All Rights Reserved.
            </p>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-secondary-fixed-dim">
              MATARA · SRI LANKA
            </p>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="bg-surface border border-outline-variant rounded-lg max-w-lg w-full p-6 md:p-8 space-y-4 text-on-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <h2 id="privacy-modal-title" className="font-display text-[22px] font-medium text-primary">
                Privacy Policy
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              The Dutchman&apos;s Street respects your privacy. Reservation requests and general inquiries submitted
              through this website are used solely by our Matara hospitality team to coordinate your dining table or
              respond to your event request.
            </p>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              We do not sell or share guest contact information with third parties. For updates or removal of a
              reservation request, please contact us directly at{' '}
              <a href={RESTAURANT_INFO.phoneHref} className="text-secondary font-medium hover:underline">
                {RESTAURANT_INFO.phone}
              </a>
              .
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="bg-primary-container text-on-primary px-5 py-2.5 rounded-lg text-[14px] font-semibold hover:bg-primary transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
