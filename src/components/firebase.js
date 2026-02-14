import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAmHrUhHQwdhdidMXxJa_EcCXveC_bq1Pc",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "portfolio-b8d2e",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);