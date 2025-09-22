// login/login.js

import {
 GoogleAuthProvider,
 signInWithRedirect,
 getRedirectResult,
 signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import { auth } from "../firebase/firebaseConfig.js";

const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("error-message");
const googleBtn = document.getElementById("googleLoginButton");

// Handle redirect result when the page loads
const provider = new GoogleAuthProvider();
getRedirectResult(auth)
 .then((result) => {
 if (result) {
  // This block runs after a successful Google sign-in redirect
  const user = result.user;
  
  if (!user.email.endsWith("@pondiuni.ac.in")) {
   errorMsg.textContent = "Only @pondiuni.ac.in email allowed.";
   return;
  }
 
  const displayName = user.displayName || user.email.split('@')[0];
  localStorage.setItem("pu_user", JSON.stringify({
   uid: user.uid,
   email: user.email,
   displayName: displayName
  }));
 
  // Redirect to homepage
  window.location.href = "../home/index.html";
 }
 })
 .catch((error) => {
 errorMsg.textContent = "Google login failed: " + error.message;
 console.error("Google sign-in error:", error);
 });

// Handle email/password login
form.addEventListener("submit", async (e) => {
 e.preventDefault();
 errorMsg.textContent = "";

 const email = document.getElementById("email").value.trim();
 const password = document.getElementById("password").value;

 if (!email.endsWith("@pondiuni.ac.in")) {
  errorMsg.textContent = "Please use your university email (@pondiuni.ac.in)";
  return;
 }

 try {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Save user info
  const displayName = user.displayName || email.split('@')[0];
  localStorage.setItem("pu_user", JSON.stringify({
   uid: user.uid,
   email: user.email,
   displayName: displayName
  }));

    window.location.href = "/index.html";

 } catch (error) {
  errorMsg.textContent = "Login failed: " + error.message;
  console.error("Login error:", error);
 }
});

// Handle Google sign-in
googleBtn.addEventListener("click", async () => {
 errorMsg.textContent = "";

 try {
  // Redirect the user to the Google sign-in page
  await signInWithRedirect(auth, provider);

 } catch (error) {
  errorMsg.textContent = "Google login failed: " + error.message;
  console.error("Google sign-in error:", error);
 }
});