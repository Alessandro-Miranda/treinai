import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  connectAuthEmulator,
  getAuth,
  setPersistence,
} from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { environment } from 'src/environments/environments';

const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

if (!environment.production) {
  connectAuthEmulator(auth, environment.emulators.auth.url);

  connectFirestoreEmulator(
    getFirestore(app),
    environment.emulators.firestore.host,
    environment.emulators.firestore.port,
  );
}

await setPersistence(auth, browserLocalPersistence);
