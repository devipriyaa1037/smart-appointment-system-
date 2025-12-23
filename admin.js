import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
import { getFirestore, collection, getDocs, orderBy, query } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-firestore.js";

// Check login
if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

const firebaseConfig = {
    apiKey: "AIzaSyAr-Za7sESx-C4mttXnFiYeEMzUBuXFh3U",
    authDomain: "beauty-parlour-appointment.firebaseapp.com",
    projectId: "beauty-parlour-appointment",
    storageBucket: "beauty-parlour-appointment.firebasestorage.app",
    messagingSenderId: "154941380940",
    appId: "1:154941380940:web:f398c9e0066d6858cdd7e9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function loadData() {
    const q = query(collection(db, "appointments"), orderBy("date", "asc"));
    const snap = await getDocs(q);
    const list = document.getElementById('appointmentList');
    list.innerHTML = "";
    snap.forEach(doc => {
        const d = doc.data();
        list.innerHTML += `<tr><td>${d.name}</td><td>${d.service}</td><td>${d.date}</td><td>${d.time}</td></tr>`;
    });
}
loadData();