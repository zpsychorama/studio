import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  "projectId": "studio-7507947836-62d90",
  "appId": "1:465505961303:web:c066ba80e9a6f25cb56a12",
  "apiKey": "AIzaSyAbMXpnIGCifgHtjvMrnycITFO_mDa2VPE",
  "authDomain": "studio-7507947836-62d90.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "465505961303"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
