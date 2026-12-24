import { useEffect, useState, type FormEvent } from 'react';
import { X, Eye, EyeOff, Info } from 'lucide-react';
import { AGENCY_NAME } from '../data/agencyData';
import {
  deriveDisplayNameFromEmail,
  validateAuthForm,
  type AgencyUser,
  type AuthFormErrors,
} from '../utils/agencyHelpers';

interface AuthModalProps {
  isOpen: boolean;
  defaultPackLabel: string;
  onClose: () => void;
  onAuthenticated: (user: AgencyUser) => void;
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.18 7.18 0 0 1 4.89 12c0-.79.14-1.56.38-2.29V6.62H1.29A11.96 11.96 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  );
}

export function AuthModal({
  isOpen,
  defaultPackLabel,
  onClose,
  onAuthenticated,
}: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthFormErrors>({});

  useEffect(() => {
    if (!isOpen) return;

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

  const switchMode = (nextMode: 'signin' | 'signup') => {
    setMode(nextMode);
    setErrors({});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateAuthForm(mode, {
      fullName,
      email,
      password,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const displayName =
      mode === 'signup' ? fullName.trim() : deriveDisplayNameFromEmail(email.trim());

    onAuthenticated({
      name: displayName,
      email: email.trim().toLowerCase(),
      provider: 'email',
      selectedPack: defaultPackLabel,
      deliveryStatus: 'Day 1 — Awaiting Kickoff Brief',
      revisionNotes: 'No revisions logged yet. Message on WhatsApp anytime.',
    });

    setFullName('');
    setEmail('');
    setPassword('');
    setErrors({});
    onClose();
  };

  const handleGoogleSignIn = () => {
    onAuthenticated({
      name: 'Google Client',
      email: 'client@gmail.com',
      provider: 'google',
      selectedPack: defaultPackLabel,
      deliveryStatus: 'Day 1 — Awaiting Kickoff Brief',
      revisionNotes: 'No revisions logged yet. Message on WhatsApp anytime.',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md bg-[#FFFFFF] rounded-xl shadow-2xl border border-[#E5E5E5] overflow-hidden">
        <div className="px-6 pt-6 pb-4 flex items-start justify-between gap-4 border-b border-[#E5E5E5]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525252]">
              {AGENCY_NAME}
            </p>
            <h2
              id="auth-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#000000] tracking-[-0.02em]"
            >
              {mode === 'signin' ? 'Client Sign In' : 'Create Client Account'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#525252] hover:text-[#000000] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Client Portal Preview Note */}
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] text-xs text-[#525252] leading-relaxed">
            <Info className="w-4 h-4 text-[#000000] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Signed-in clients can view their{' '}
              <span className="font-semibold text-[#000000]">Selected Pack</span>,{' '}
              <span className="font-semibold text-[#000000]">3-Day Delivery Status</span>,
              and <span className="font-semibold text-[#000000]">Revision Notes</span>.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 gap-1 p-1 bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg mb-5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              onClick={() => switchMode('signin')}
              className={`py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'bg-[#000000] text-[#FFFFFF]'
                  : 'text-[#525252] hover:text-[#000000]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => switchMode('signup')}
              className={`py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-[#000000] text-[#FFFFFF]'
                  : 'text-[#525252] hover:text-[#000000]'
              }`}
            >
              Sign Up
            </button>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-[#000000] bg-[#FFFFFF] hover:bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg transition-colors cursor-pointer"
          >
            <GoogleMark />
            <span>Continue with Google</span>
          </button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E5E5E5]" />
            <span className="text-xs text-[#525252]">or with email</span>
            <div className="h-px flex-1 bg-[#E5E5E5]" />
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-sm font-semibold text-[#000000] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#FFFFFF] text-[#000000] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-[#000000] ${
                    errors.fullName ? 'border-red-500' : 'border-[#E5E5E5]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-sm font-semibold text-[#000000] mb-1.5"
              >
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#FFFFFF] text-[#000000] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-[#000000] ${
                  errors.email ? 'border-red-500' : 'border-[#E5E5E5]'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-sm font-semibold text-[#000000] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                  placeholder="At least 6 characters"
                  aria-invalid={Boolean(errors.password)}
                  className={`w-full px-3.5 py-2.5 pr-11 text-sm rounded-lg border bg-[#FFFFFF] text-[#000000] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-[#000000] ${
                    errors.password ? 'border-red-500' : 'border-[#E5E5E5]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#525252] hover:text-[#000000] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold text-[#FFFFFF] bg-[#000000] hover:bg-[#262626] rounded-lg transition-colors cursor-pointer"
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-[#525252]">
            Session preview is stored locally in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
