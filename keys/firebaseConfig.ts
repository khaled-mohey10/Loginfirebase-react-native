// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDKM1_41iu3DNNOlHLVHgR5zZVybXe8S_U",
  authDomain: "my-code-478b4.firebaseapp.com",
  projectId: "my-code-478b4",
  storageBucket: "my-code-478b4.firebasestorage.app",
  messagingSenderId: "614473780973",
  appId: "1:614473780973:web:35f781b1efe7ad3910c6e4",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
