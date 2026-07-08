// firebase-config.js
// Replace the values below with your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUE_HHkiIr01HkwbTCfdRwhfs4ZvuMB2E",
  authDomain: "jeanne-letter-64eea.firebaseapp.com",
  projectId: "jeanne-letter-64eea",
  storageBucket: "jeanne-letter-64eea.firebasestorage.app",
  messagingSenderId: "872393336033",
  appId: "1:872393336033:web:350eebd1ba675cc61143a0"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
// Force long-polling so Chrome doesn't block local file database connections!
db.settings({ experimentalForceLongPolling: true });
const storage = firebase.storage();
