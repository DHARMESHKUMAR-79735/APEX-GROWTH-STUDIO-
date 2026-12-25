import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ADMIN_EMAIL, type DeliveryMode } from './data/agencyData';
import { auth } from './lib/firebase';
import {
  checkIsAdminDocument,
  updateUserSelection,
  upsertUserProfile,
} from './services/reviewService';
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
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { WhatsAppButton } from './components/WhatsAppButton';

const DEFAULT_PACK = 'Signature — ₹5,000';

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AgencyUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('normal');
  const [lastSelectedPack, setLastSelectedPack] = useState<string>(DEFAULT_PACK);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser || !firebaseUser.email) {
        setUser(null);
        setIsAdmin(false);
        setIsAdminOpen(false);
        setAuthReady(true);
        return;
      }

      const normalizedEmail = firebaseUser.email.toLowerCase();
      const nextUser: AgencyUser = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || normalizedEmail.split('@')[0],
        email: normalizedEmail,
        emailVerified: firebaseUser.emailVerified,
        provider: 'google',
        selectedPack: lastSelectedPack,
        deliveryMode,
      };
      setUser(nextUser);
      setAuthReady(true);

      // Verify admin privilege from verified email match or trusted /admins/{uid} document
      const emailAdmin =
        firebaseUser.emailVerified && normalizedEmail === ADMIN_EMAIL.toLowerCase();
      if (emailAdmin) {
        setIsAdmin(true);
      } else if (firebaseUser.emailVerified) {
        void checkIsAdminDocument(firebaseUser.uid).then((exists) => {
          setIsAdmin(exists);
        });
      } else {
        setIsAdmin(false);
      }

      if (firebaseUser.emailVerified) {
        void upsertUserProfile({
          uid: firebaseUser.uid,
          name: nextUser.name,
          email: normalizedEmail,
          selectedPack: nextUser.selectedPack,
          deliveryMode: nextUser.deliveryMode,
        }).catch(() => {
          // Non-fatal profile sync error is already logged by handleFirestoreError
        });
      }
    });

    return unsubscribe;
  }, []);

  const handleSelectPack = (packLabel: string) => {
    setLastSelectedPack(packLabel);
    setUser((current) =>
      current ? { ...current, selectedPack: packLabel } : current
    );
    if (user?.emailVerified) {
      void updateUserSelection(user.uid, packLabel, deliveryMode).catch(() => {
        // Already logged
      });
    }
  };

  const handleChangeDeliveryMode = (nextMode: DeliveryMode) => {
    setDeliveryMode(nextMode);
    setUser((current) =>
      current ? { ...current, deliveryMode: nextMode } : current
    );
    if (user?.emailVerified) {
      void updateUserSelection(user.uid, lastSelectedPack, nextMode).catch(() => {
        // Already logged
      });
    }
  };

  const handleSignOut = async () => {
    setIsAdminOpen(false);
    await signOut(auth);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2F3] text-[#211D25]">
      <Navbar
        user={user}
        isAdmin={isAdmin}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSignOut={() => void handleSignOut()}
      />

      <main className="flex-1">
        <HeroSection />
        <ShowcaseSliderSection />
        <PricingSection
          deliveryMode={deliveryMode}
          onChangeDeliveryMode={handleChangeDeliveryMode}
          onSelectPack={handleSelectPack}
        />
        <CompareSection />
        <CustomBuilderSection
          deliveryMode={deliveryMode}
          onChangeDeliveryMode={handleChangeDeliveryMode}
        />
        <WhyStudioSection />
        <ReviewsSection
          authReady={authReady}
          user={user}
          onOpenAuth={() => setIsAuthOpen(true)}
        />
        <FaqSection />
      </main>

      <Footer isAdmin={isAdmin} onOpenAdmin={() => setIsAdminOpen(true)} />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        isAdmin={isAdmin}
        onClose={() => setIsAdminOpen(false)}
      />

      <WhatsAppButton />
    </div>
  );
}
