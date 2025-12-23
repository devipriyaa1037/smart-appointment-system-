import { initializeApp } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/9.17.1/firebase-firestore.js";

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

document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('statusMessage');
    
    const data = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        service: document.getElementById('serviceType').value,
        date: document.getElementById('bookingDate').value,
        time: document.getElementById('bookingTime').value
    };

    const q = query(collection(db, "appointments"), where("date", "==", data.date), where("time", "==", data.time));
    const snap = await getDocs(q);

    if (!snap.empty) {
        msg.innerText = "❌ Slot already taken!";
        msg.style.color = "red";
    } else {
        await addDoc(collection(db, "appointments"), data);
        msg.innerText = "✅ Booking Confirmed!";
        msg.style.color = "green";
        e.target.reset();
    }
});