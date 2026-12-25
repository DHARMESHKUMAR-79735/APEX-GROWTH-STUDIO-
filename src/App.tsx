import { useEffect, useState } from 'react';
import type { AgencyUser } from './utils/agencyHelpers';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseSliderSection } from './components/ShowcaseSliderSection';
import { PricingSection } from './components/PricingSection';
import { CompareSection } from './components/CompareSection';
import { CustomBuilderSection } from './components/CustomBuilderSection';
import { WhyStudioSection } from './components/WhyStudioSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { WhatsAppButton } from './components/WhatsAppButton';

const USER_STORAGE_KEY = 'kolvex_studio_user';
const DEFAULT_PACK = 'Signature — ₹5,000';

function loadStoredUser(): AgencyUser | null {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AgencyUser;
    if (parsed && typeof parsed.email === 'string' && typeof parsed.name === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [user, setUser] = useState<AgencyUser | null>(loadStoredUser);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [lastSelectedPack, setLastSelectedPack] = useState<string>(DEFAULT_PACK);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [user]);

  const handleSelectPack = (packLabel: string) => {
    setLastSelectedPack(packLabel);
    setUser((current) =>
      current ? { ...current, selectedPack: packLabel } : current
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#000000]">
      <Navbar
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={() => setUser(null)}
      />

      <main className="flex-1">
        <HeroSection />
        <ShowcaseSliderSection />
        <PricingSection onSelectPack={handleSelectPack} />
        <CompareSection />
        <CustomBuilderSection />
        <WhyStudioSection />
        <ReviewsSection />
        <FaqSection />
      </main>

      <Footer />

      <AuthModal
        isOpen={isAuthOpen}
        defaultPackLabel={lastSelectedPack}
        onClose={() => setIsAuthOpen(false)}
        onAuthenticated={setUser}
      />

      <WhatsAppButton />
    </div>
  );
}
