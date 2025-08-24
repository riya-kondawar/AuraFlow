// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider  } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyAuV6MINwMYAst0zPh4Jsj9thjQe_TTI6s",
  authDomain: "colorcare-df384.firebaseapp.com",
  databaseURL: "https://colorcare-df384-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "colorcare-df384",
  storageBucket: "colorcare-df384.appspot.com",
  messagingSenderId: "205520999394",
  appId: "1:205520999394:web:4550b6085d0320047e5fbb",
  measurementId: "G-BPYTW0K664"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');

export const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');

export const analytics = getAnalytics(app);
export const database = getDatabase(app);