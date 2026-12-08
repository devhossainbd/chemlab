import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { signInAnonymously, type User } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getFirebaseAuth } from './firebaseAuth';

const firebaseConfig: FirebaseOptions = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const requiredConfigKeys: (keyof FirebaseOptions)[] = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
];

export function isFirebaseConfigured() {
  return requiredConfigKeys.every((key) => Boolean(firebaseConfig[key]));
}

function getFirebaseApp() {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Add the EXPO_PUBLIC_FIREBASE_* values from your Firebase web app to .env.');
  }
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseDatabase() {
  return getFirestore(getFirebaseApp());
}

export function getFirebaseStorage() {
  return getStorage(getFirebaseApp());
}

let anonymousSignIn: Promise<User> | null = null;

export async function getFirebaseUser(): Promise<User> {
  const auth = getFirebaseAuth(getFirebaseApp());
  await auth.authStateReady();
  if (auth.currentUser) return auth.currentUser;

  if (!anonymousSignIn) {
    anonymousSignIn = signInAnonymously(auth)
      .then(({ user }) => user)
      .finally(() => {
        anonymousSignIn = null;
      });
  }
  return anonymousSignIn;
}
