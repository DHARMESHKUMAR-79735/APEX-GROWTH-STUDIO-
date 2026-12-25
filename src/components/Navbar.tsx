import { useState } from 'react';
import { Menu, X, LogOut, User, Shield, PackageCheck, Clock } from 'lucide-react';
import { AGENCY_NAME } from '../data/agencyData';
import type { AgencyUser } from '../utils/agencyHelpers';

interface NavbarProps {
  user: AgencyUser | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: 'Packages', href: '#packages' },
  { label: 'Compare', href: '#compare' },
  { label: 'Custom Builder', href: '#custom-builder' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({
  user,
  isAdmin,
  onOpenAuth,
  onOpenAdmin,
  onSignOut,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const firstName = user ? user.name.split(' ')[0] : '';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#211D25]/95 backdrop-blur-md border-b border-[#F6F2F3]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-[#F6F2F3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927E91]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="w-6 h-6 shrink-0"
          >
            <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#927E91" />
            <path
              d="M8.25 7.25V16.75M15.75 7.25L8.25 12.75M10.75 10.92L15.75 16.75"
              stroke="#211D25"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{AGENCY_NAME}</span>
        </a>

        {/* Primary Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CBC2CB]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F6F2F3] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#927E91] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#927E91]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0 relative">
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              data-testid="nav-admin-button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F6F2F3] bg-[#2B2531] hover:bg-[#3A3242] border border-[#927E91]/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#C8B9C7]" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}

          {user ? (
            <>
              <button
                type="button"
                onClick={() => setAccountMenuOpen((open) => !open)}
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#211D25] bg-[#F6F2F3] hover:bg-[#EDE6E9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91]"
              >
                <User className="w-4 h-4 text-[#927E91]" aria-hidden="true" />
                <span>{firstName}</span>
              </button>

              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-12 w-72 rounded-xl bg-[#F6F2F3] text-[#211D25] shadow-2xl border border-[#DDD5DC] p-4 z-50"
                >
                  <div className="pb-3 border-b border-[#DDD5DC]">
                    <p className="text-sm font-bold truncate">{user.name}</p>
                    <p className="text-xs text-[#564D58] truncate">{user.email}</p>
                    {isAdmin && (
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#211D25] bg-[#E6DDE5] px-2 py-0.5 rounded">
                        <Shield className="w-3 h-3 text-[#7E6B7D]" aria-hidden="true" />
                        Administrator
                      </span>
                    )}
                  </div>

                  <div className="py-3 space-y-2.5 text-xs border-b border-[#DDD5DC]">
                    <div className="flex items-start gap-2.5">
                      <PackageCheck className="w-4 h-4 text-[#927E91] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[#564D58]">Selected Pack</p>
                        <p className="font-semibold text-[#211D25]">{user.selectedPack}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-[#927E91] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-[#564D58]">Delivery Preference</p>
                        <p className="font-semibold text-[#211D25]">
                          {user.deliveryMode === 'urgent'
                            ? 'Urgent Priority (starts at ₹250)'
                            : 'Normal Delivery (3 Days)'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {isAdmin && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        onOpenAdmin();
                      }}
                      className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors cursor-pointer"
                    >
                      <Shield className="w-4 h-4" aria-hidden="true" />
                      Open Admin Dashboard
                    </button>
                  )}

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onSignOut();
                    }}
                    className="w-full mt-1.5 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-[#211D25] hover:bg-[#EDE6E9] rounded-lg transition-colors cursor-pointer"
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
              className="px-5 py-2 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2F3]"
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
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#F6F2F3] hover:bg-[#2B2531] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#211D25] border-t border-[#F6F2F3]/10 px-5 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#CBC2CB] hover:text-[#F6F2F3] hover:bg-[#2B2531] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#F6F2F3]/10 space-y-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold text-[#F6F2F3] bg-[#2B2531] border border-[#927E91]/50 rounded-lg transition-colors"
              >
                <Shield className="w-4 h-4 text-[#C8B9C7]" aria-hidden="true" />
                Admin Dashboard
              </button>
            )}

            {user ? (
              <div className="space-y-3 px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F6F2F3] truncate">{user.name}</p>
                    <p className="text-xs text-[#CBC2CB] truncate">{user.selectedPack}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onSignOut();
                    }}
                    className="px-3 py-2 text-sm font-semibold text-[#F6F2F3] hover:bg-[#2B2531] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-3 text-sm font-semibold text-[#F6F2F3] bg-[#927E91] hover:bg-[#7E6B7D] rounded-lg transition-colors"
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
