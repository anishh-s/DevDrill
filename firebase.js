// Import the functions you need from the SDKs you need
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
// import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
// import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-analytics.js";

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDNeEHbs3q2vqaZnsGhrMMSJcSLn9g-J3I",
//   authDomain: "devdrill-8fc59.firebaseapp.com",
//   projectId: "devdrill-8fc59",
//   storageBucket: "devdrill-8fc59.firebasestorage.app",
//   messagingSenderId: "957236637898",
//   appId: "1:957236637898:web:6d72070cc3ad6ab30d8433",
//   measurementId: "G-V7WQS1BEHP"
// };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// const db = getFirestore(app);
// let analytics = null;

// Initialize analytics only in browser environment
// if (typeof window !== 'undefined') {
//   analytics = getAnalytics(app);
// }

// document.getElementById("Loginbtn").addEventListener("click", ()=>{
    
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   signInWithEmailAndPassword(auth, email, password)
//     .then((userCredential) => {
//       // Signed in
//       const user = userCredential.user;
//       console.log(user);
//       window.location.href = "index.html";
//     })
//     .catch((error) => {
//       const errorCode = error.code;
//       const errorMessage = error.message;
//       console.error(errorCode, errorMessage);
//     });
//     }
// )

// export { app, auth, db, analytics };









// import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

// document.getElementById("Signupbtn")?.addEventListener("click", () => {
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   createUserWithEmailAndPassword(auth, email, password)
//     .then((userCredential) => {
//       window.location.href = "index.html";
//     })
//     .catch((error) => {
//       console.error(error.code, error.message);
//     });
// });







// firebase.js (in same folder as login/signup)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-analytics.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDNeEHbs3q2vqaZnsGhrMMSJcSLn9g-J3I",
  authDomain: "devdrill-8fc59.firebaseapp.com",
  projectId: "devdrill-8fc59",
  storageBucket: "devdrill-8fc59.appspot.com",
  messagingSenderId: "957236637898",
  appId: "1:957236637898:web:6d72070cc3ad6ab30d8433",
  measurementId: "G-V7WQS1BEHP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// ✅ Login handler
document.getElementById("Loginbtn")?.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((err) => {
      alert("Login Error: " + err.message);
    });
});

// ✅ Signup handler
document.getElementById("Signupbtn")?.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((err) => {
      alert("Signup Error: " + err.message);
    });
});