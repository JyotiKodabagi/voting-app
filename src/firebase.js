import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyApHj7jaTKUqJRAcNRAqWzHwVcHVYamlw4",
  authDomain: "voting-app-1feb7.firebaseapp.com",
  projectId: "voting-app-1feb7",
};

// ✅ FIRST initialize app
const app = initializeApp(firebaseConfig);

// ✅ THEN use it
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const db = getFirestore(app);