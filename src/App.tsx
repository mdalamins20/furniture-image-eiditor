import { useState, useEffect, lazy, Suspense, useCallback } from 'react';
import AppHeader from './components/Header/AppHeader';
import AppHub from './components/Hub/AppHub';
import WhatsNewModal from './components/Common/WhatsNewModal';
import { AuthProvider } from './context/AuthContext';
import { DialogProvider } from './context/DialogContext';
import { shouldShowWhatsNew, markWhatsNewSeen } from './data/whatsNew';
import { type AppModuleType } from './types';

// Route-level code splitting: load heavy studio modules on demand for instant initial page load
const DailyPostModule = lazy(() => import('./modules/daily-post/DailyPostModule'));
const PhotoCardModule = lazy(() => import('./modules/photo-card/PhotoCardModule'));
const BoostAdsModule = lazy(() => import('./modules/boost-ads/BoostAdsModule'));
const ProfileModule = lazy(() => import('./modules/profile/ProfileModule'));
const AuthModal = lazy(() =>
  import('./components/Auth/AuthModal').then(m => ({ default: m.AuthModal }))
);

function ModuleLoadingFallback() {
  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center gap-3 p-8 select-none">
      <div className="w-10 h-10 rounded-2xl border-3 border-blue-600/20 border-t-blue-600 animate-spin" />
      <p className="text-xs font-bold text-gray-500 tracking-wide">স্টুডিও লোড হচ্ছে...</p>
    </div>
  );
}

function AppContent() {
  const [currentModule, setCurrentModule] = useState<AppModuleType>('hub');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState<boolean>(() => shouldShowWhatsNew());

  const handleCloseWhatsNew = useCallback(() => {
    markWhatsNewSeen();
    setIsWhatsNewOpen(false);
  }, []);

  // Global module navigation event listener
  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<AppModuleType>;
      if (customEvent.detail) {
        setCurrentModule(customEvent.detail);
      }
    };
    window.addEventListener('navigate-module', handleNavigate);
    return () => window.removeEventListener('navigate-module', handleNavigate);
  }, []);

  return (
    <div className="h-screen overflow-hidden bg-[#F5F5F7] flex flex-col font-sans selection:bg-blue-200 selection:text-gray-900">
      {/* Native Desktop Pro App Header with Studio Switcher & Cloud Manager */}
      <AppHeader 
        currentModule={currentModule} 
        onSelectModule={setCurrentModule}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full mx-auto flex flex-col overflow-hidden">
        {currentModule === 'hub' && (
          <div className="flex-1 w-full overflow-y-auto custom-scrollbar p-2 sm:p-4">
            <AppHub
              onSelectModule={setCurrentModule}
              onOpenWhatsNew={() => setIsWhatsNewOpen(true)}
            />
          </div>
        )}

        <Suspense fallback={<ModuleLoadingFallback />}>
          {currentModule === 'daily-post' && (
            <div className="flex-1 w-full p-1 sm:p-2 lg:p-4 xl:p-6 flex flex-col overflow-y-auto lg:overflow-hidden custom-scrollbar">
              <DailyPostModule />
            </div>
          )}

          {currentModule === 'photo-card' && (
            <div className="flex-1 w-full p-1 sm:p-2 lg:p-4 xl:p-6 flex flex-col overflow-y-auto lg:overflow-hidden custom-scrollbar">
              <PhotoCardModule />
            </div>
          )}

          {currentModule === 'boost-ads' && (
            <div className="flex-1 w-full p-1 sm:p-2 lg:p-4 xl:p-6 flex flex-col overflow-y-auto lg:overflow-hidden custom-scrollbar">
              <BoostAdsModule />
            </div>
          )}

          {currentModule === 'profile' && (
            <div className="flex-1 w-full overflow-y-auto custom-scrollbar p-2 sm:p-4">
              <ProfileModule onBackToStudio={(mod) => setCurrentModule(mod || 'hub')} />
            </div>
          )}
        </Suspense>
      </main>

      {/* Cloud Authentication Modal (loaded lazily only when opened) */}
      {isAuthModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
          />
        </Suspense>
      )}

      {/* Automatic What's New Popup (shows once per live release until dismissed) */}
      <WhatsNewModal
        isOpen={isWhatsNewOpen}
        onClose={handleCloseWhatsNew}
      />
    </div>
  );
}

export default function App() {
  return (
    <DialogProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </DialogProvider>
  );
}
