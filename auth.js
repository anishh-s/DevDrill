// document.addEventListener("DOMContentLoaded", () => {

    // SIGNUP FUNCTION
    // if (document.getElementById("signup-form")) {
    //     document.getElementById("signup-form").addEventListener("submit", function (event) {
    //         event.preventDefault();
            
    //         let username = document.getElementById("signup-username").value.trim();
    //         let email = document.getElementById("signup-email").value.trim();
    //         let password = document.getElementById("signup-password").value.trim();
            
    //         if (username === "" || email === "" || password === "") {
    //             alert("All fields are required!");
    //             return;
    //         }

    //         let users = JSON.parse(localStorage.getItem("users")) || [];
            
    //         if (users.find(user => user.email === email)) {
    //             alert("Email is already registered. Please log in.");
    //             return;
    //         }

    //         users.push({ username, email, password });
    //         localStorage.setItem("users", JSON.stringify(users));

    //         alert("Signup successful! Redirecting to login page.");
    //         window.location.href = "login.html";
    //     });
    // }

    // LOGIN FUNCTION
//     if (document.getElementById("login-form")) {
//         document.getElementById("login-form").addEventListener("submit", function (event) {
//             event.preventDefault();

//             let email = document.getElementById("email").value.trim();
//             let password = document.getElementById("password").value.trim();
            
//             if (email === "" || password === "") {
//                 alert("All fields are required!");
//                 return;
//             }

//             let users = JSON.parse(localStorage.getItem("users")) || [];
//             let validUser = users.find(user => user.email === email && user.password === password);

//             if (validUser) {
//                 localStorage.setItem("loggedInUser", JSON.stringify(validUser));
//                 alert("Login successful! Redirecting to home page.");
//                 window.location.href = "index.html";
//             } else {
//                 alert("Invalid email or password. Please try again.");
//             }
//         });
//     }

//     // CHECK IF USER IS LOGGED IN
//     if (document.getElementById("logout-btn")) {
//         let user = JSON.parse(localStorage.getItem("loggedInUser"));
//         if (user) {
//             document.getElementById("welcome-message").innerText = `Welcome, ${user.username}!`;
//             document.getElementById("logout-btn").addEventListener("click", function () {
//                 localStorage.removeItem("loggedInUser");
//                 alert("Logged out successfully!");
//                 window.location.href = "login.html";
//             });
//         } else {
//             document.getElementById("welcome-message").innerText = "Please log in.";
//         }
//     }
// });







// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
// import {
//   getAuth,
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword
// } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyDNeEHbs3q2vqaZnsGhrMMSJcSLn9g-J3I",
//   authDomain: "devdrill-8fc59.firebaseapp.com",
//   projectId: "devdrill-8fc59",
//   storageBucket: "devdrill-8fc59.appspot.com",
//   messagingSenderId: "957236637898",
//   appId: "1:957236637898:web:6d72070cc3ad6ab30d8433",
//   measurementId: "G-V7WQS1BEHP"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// Signup
// document.getElementById("signup-form")?.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const email = document.getElementById("signup-email").value;
//   const password = document.getElementById("signup-password").value;

//   createUserWithEmailAndPassword(auth, email, password)
//     .then(() => window.location.href = "index.html")
//     .catch((error) => alert("Signup failed: " + error.message));
// });

// Login
// document.getElementById("login-form")?.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const email = document.getElementById("login-email").value;
//   const password = document.getElementById("login-password").value;

//   signInWithEmailAndPassword(auth, email, password)
//     .then(() => window.location.href = "index.html")
//     .catch((error) => alert("Login failed: " + error.message));
// });





import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.11.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNeEHbs3q2vqaZnsGhrMMSJcSLn9g-J3I",
  authDomain: "devdrill-8fc59.firebaseapp.com",
  projectId: "devdrill-8fc59",
  storageBucket: "devdrill-8fc59.appspot.com",
  messagingSenderId: "957236637898",
  appId: "1:957236637898:web:6d72070cc3ad6ab30d8433",
  measurementId: "G-V7WQS1BEHP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Signup
document.getElementById("signup-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      // Store success flag in localStorage
      localStorage.setItem("signupSuccess", "true");
      window.location.href = "index.html";
    })
    .catch((error) => alert("Signup failed: " + error.message));
});

// Login
document.getElementById("login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      localStorage.setItem("loginSuccess", "true");
      window.location.href = "index.html";
    })
    .catch((error) => alert("Login failed: " + error.message));
});