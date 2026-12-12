import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore
} from 'firebase/firestore';

// Safe environment configuration with fallback
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoKeyFallbackNotConfigured',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'furniture-image-editor.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'furniture-image-editor',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'furniture-image-editor.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1234567890:web:abcdef123456',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || undefined
};

export const isFirebaseConfigured = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY && 
  import.meta.env.VITE_FIREBASE_PROJECT_ID
);

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Modern Firebase v13 persistent multi-tab local cache (replaces deprecated enableIndexedDbPersistence)
let firestoreInstance: Firestore;
try {
  if (typeof window !== 'undefined' && isFirebaseConfigured) {
    firestoreInstance = initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager()
      })
    });
  } else {
    firestoreInstance = getFirestore(app);
  }
} catch {
  // Fallback if Firestore was already initialized (e.g. during HMR)
  firestoreInstance = getFirestore(app);
}
export const db = firestoreInstance;

// Deferred Analytics Initialization (bundle-defer-third-party: never blocks initial paint)
if (typeof window !== 'undefined' && isFirebaseConfigured) {
  const initAnalytics = () => {
    import('firebase/analytics')
      .then(({ getAnalytics, isSupported }) =>
        isSupported().then((supported) => {
          if (supported) getAnalytics(app);
        })
      )
      .catch(() => {});
  };
  if ('requestIdleCallback' in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(initAnalytics);
  } else {
    setTimeout(initAnalytics, 1500);
  }
}

export default app;

