import { useEffect, useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { AGENCY_NAME } from '../data/agencyData';
import { auth, googleProvider } from '../lib/firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function BrandedGoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46ZM12 22c2.75 0 5.06-.9 6.75-2.46l-3.3-2.56c-.92.62-2.1.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22ZM6.3 13.76a6 6 0 0 1 0-3.52V7.6H2.89a10 10 0 0 0 0 8.8l3.41-2.64ZM12 6.04c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 2.99 14.74 2 12 2A10 10 0 0 0 2.89 7.6l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z" />
    </svg>
  );
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage(null);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setErrorMessage('Sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked') {
        setErrorMessage('Your browser blocked the sign-in popup. Please allow popups and try again.');
      } else {
        setErrorMessage('Unable to complete Google sign-in right now. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18141C]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md bg-[#F6F2F3] text-[#211D25] rounded-2xl shadow-2xl border border-[#DDD5DC] overflow-hidden">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4 border-b border-[#DDD5DC]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7E6B7D]">
              {AGENCY_NAME}
            </p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#211D25] tracking-[-0.02em]"
            >
              Sign In
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#564D58] hover:text-[#211D25] hover:bg-[#EDE6E9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#EDE6E9] border border-[#DDD5DC] text-xs text-[#564D58] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#927E91] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Sign in with your verified Google account to track your{' '}
              <span className="font-semibold text-[#211D25]">Selected Pack</span>,
              submit a{' '}
              <span className="font-semibold text-[#211D25]">Verified Client Review</span>,
              or access the protected{' '}
              <span className="font-semibold text-[#211D25]">Admin Dashboard</span>.
            </p>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#E6DDE5] border border-[#927E91] text-xs font-medium text-[#211D25]"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[#F6F2F3] bg-[#211D25] hover:bg-[#2B2531] disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927E91]"
          >
            <BrandedGoogleMark />
            <span>{submitting ? 'Signing in...' : 'Continue with Google'}</span>
          </button>

          <p className="text-center text-xs text-[#564D58]">
            Protected by Firebase Authentication. Only verified client emails can submit reviews.
          </p>
        </div>
      </div>
    </div>
  );
}
