import { initializeApp } from "firebase/app";

import { 
  getAuth 
} from "firebase/auth";

import { 
  getFirestore 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAXpKME34x38GQbmHavWFpTvHDT0j33ShU",
  authDomain: "vexora-50901.firebaseapp.com",
  databaseURL: "https://vexora-50901-default-rtdb.firebaseio.com",
  projectId: "vexora-50901",
  storageBucket: "vexora-50901.firebasestorage.app",
  messagingSenderId: "1085045353538",
  appId: "1:1085045353538:web:aeca73c2b7bc4716c911db",
  measurementId: "G-0EJT3WKTQC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);