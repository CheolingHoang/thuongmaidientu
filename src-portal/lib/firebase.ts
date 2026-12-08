import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || ''
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.storageBucket &&
    firebaseConfig.appId
);

let primaryApp: FirebaseApp | null = null;
let primaryAuth: Auth | null = null;
let primaryDb: Firestore | null = null;
let primaryStorage: FirebaseStorage | null = null;

if (isFirebaseConfigured) {
  primaryApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  primaryAuth = getAuth(primaryApp);
  primaryDb = getFirestore(primaryApp);
  primaryStorage = getStorage(primaryApp);
}

export const app = primaryApp;
export const auth = primaryAuth;
export const db = primaryDb;
export const storage = primaryStorage;

export function getSecondaryAuth(): Auth {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase chưa được cấu hình trong tệp .env.');
  }
  const existing = getApps().find((item) => item.name === 'memberProvisioner');
  const secondaryApp = existing || initializeApp(firebaseConfig, 'memberProvisioner');
  return getAuth(secondaryApp);
}
