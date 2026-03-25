const firebaseConfig = {
    apiKey: "AIzaSyCkk2ybw8kYwpC2xSI5k6i2E6IrZZ4dZQ8",
    authDomain: "golf-app-ae364.firebaseapp.com",
    projectId: "golf-app-ae364",
    storageBucket: "golf-app-ae364.firebasestorage.app",
    messagingSenderId: "632313081122",
    appId: "1:632313081122:web:fbec15ea1b2271c18e897b",
    measurementId: "G-SJHV0EZZ5K"
  };

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

