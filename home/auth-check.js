// auth-check.js
import { auth } from "../firebase/firebaseConfig.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  // Add a small delay to prevent a redirect loop
  setTimeout(() => {
    if (!user) {
      // Check the current URL to avoid unnecessary redirects
      if (window.location.pathname !== '/login/login.html') {
        window.location.href = "../login/login.html"; // Redirect if not logged in
      }
    } else {
      // User is logged in, you can update the UI
      const usernameEl = document.getElementById("header-username");
      if (usernameEl) {
        let displayName = user.displayName;
        if (!displayName) {
          displayName = user.email.split("@")[0];
        }
        usernameEl.textContent = displayName;
        usernameEl.style.fontSize = "1rem";
        usernameEl.style.fontWeight = "600";
      }
    }
  }, 50); // A small delay of 50ms is usually enough
});
