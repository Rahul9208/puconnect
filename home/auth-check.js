import { auth } from "../firebase/firebaseConfig.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";



onAuthStateChanged(auth, (user) => {

 if (!user) {

  window.location.href = "../login/login.html"; // redirect if not logged in

 } else {

  const usernameEl = document.getElementById("header-username");

  if (usernameEl) {

   // Prefer stored displayName from signup (case preserved)

   let displayName = user.displayName;



   // If no displayName, use email's first part (original casing if possible)

   if (!displayName) {

    displayName = user.email.split("@")[0];

   }



   usernameEl.textContent = displayName; // no @

   usernameEl.style.fontSize = "1rem";

   usernameEl.style.fontWeight = "600";

  }

 }

});