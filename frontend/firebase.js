import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAIDBEa6KZ-IEJWIRSEtdP5dA6eybIyEUs",
  authDomain: "silentshield25.firebaseapp.com",
  projectId: "silentshield25",
  storageBucket: "silentshield25.firebasestorage.app",
  messagingSenderId: "359516054320",
  appId: "1:359516054320:web:1bd1e3ae785787f529def5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
