import { useState } from 'react';
import { Menu, X, LogOut, User, Clock, PackageCheck, FileText } from 'lucide-react';
import { AGENCY_NAME } from '../data/agencyData';
import type { AgencyUser } from '../utils/agencyHelpers';

interface NavbarProps {
  user: AgencyUser | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Compare', href: '#compare' },
  { label: 'Custom Builder', href: '#custom-builder' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ user, onOpenAuth, onSignOut }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const firstName = user ? user.name.split(' ')[0] : '';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E5E5]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Bold minimal black wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-[#000000] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="w-6 h-6 shrink-0"
          >
            <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#000000" />
            <path
              d="M8.25 7.25V16.75M15.75 7.25L8.25 12.75M10.75 10.92L15.75 16.75"
              stroke="#FFFFFF"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{AGENCY_NAME}</span>
        </a>

        {/* Zone 2: Minimal navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525252]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#000000] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#000000] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Solid black Sign In button */}
        <div className="hidden md:flex items-center shrink-0 relative">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => setAccountMenuOpen((open) => !open)}
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#000000] hover:bg-[#262626] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
              >
                <User className="w-4 h-4 text-white/80" aria-hidden="true" />
                <span>{firstName}</span>
              </button>
              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-12 w-72 rounded-xl bg-[#FFFFFF] text-[#000000] shadow-2xl border border-[#E5E5E5] p-4 z-50"
                >
                  <div className="pb-3 border-b border-[#E5E5E5]">
                    <p className="text-sm font-bold truncate">{user.name}</p>
                    <p className="text-xs text-[#525252] truncate">{user.email}</p>
                  </div>
                  <div className="py-3 space-y-2.5 text-xs border-b border-[#E5E5E5]">
                    <div className="flex items-start gap-2.5">
                      <PackageCheck className="w-4 h-4 text-[#000000] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[#525252]">Selected Pack</p>
                        <p className="font-semibold text-[#000000]">
                          {user.selectedPack ?? 'Signature — ₹5,000'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#000000] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[#525252]">3-Day Delivery Status</p>
                        <p className="font-semibold text-[#000000]">
                          {user.deliveryStatus ?? 'Day 1 — Awaiting Kickoff Brief'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <FileText className="w-4 h-4 text-[#000000] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[#525252]">Revision Notes</p>
                        <p className="text-[#525252] leading-snug">
                          {user.revisionNotes ?? 'No revisions logged yet. Message on WhatsApp anytime.'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onSignOut();
                    }}
                    className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-[#000000] hover:bg-[#F5F5F5] rounded-lg transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#000000] hover:bg-[#262626] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#000000] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFFFF] border-t border-[#E5E5E5] px-5 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#525252] hover:text-[#000000] hover:bg-[#F5F5F5] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#E5E5E5]">
            {user ? (
              <div className="space-y-3 px-3 py-2">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#000000] truncate">{user.name}</p>
                    <p className="text-xs text-[#525252] truncate">
                      {user.selectedPack ?? 'Signature — ₹5,000'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignOut();
                    }}
                    className="px-3 py-2 text-sm font-semibold text-[#000000] hover:bg-[#F5F5F5] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Sign Out
                  </button>
                </div>
                <p className="text-xs text-[#525252]">
                  Status: {user.deliveryStatus ?? 'Day 1 — Awaiting Kickoff Brief'}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-3 text-sm font-semibold text-[#FFFFFF] bg-[#000000] hover:bg-[#262626] rounded-lg transition-colors"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
