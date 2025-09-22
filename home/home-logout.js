import { auth } from "../firebase/firebaseConfig.js";

import { signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";



document.addEventListener("DOMContentLoaded", () => {

  const logoutBtn = document.getElementById("logoutBtn");



  if (logoutBtn) {

    logoutBtn.addEventListener("click", async (e) => {

      e.preventDefault();

      try {

        await signOut(auth);

        localStorage.removeItem("pu_user");

        window.location.href = "../login/login.html";

      } catch (error) {

        alert("Error logging out: " + error.message);

      }

    });

  }

});