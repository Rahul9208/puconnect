// firebase/firebaseConfig.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";



const firebaseConfig = {

 apiKey: "AIzaSyB4DOKeKYbGEU_4Wojj2glO0Ms0ahX1c5A",

 authDomain: "communityapp-cff30.firebaseapp.com",

 projectId: "communityapp-cff30",

 storageBucket: "communityapp-cff30.appspot.com",

 messagingSenderId: "511076815024",

 appId: "1:511076815024:web:bc65119b2d643b67edab75",

 measurementId: "G-LR3HL7073W"

};



const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);