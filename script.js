import { getFirestore, collection, addDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore(window.firebaseApp);
const toast = document.getElementById("toast");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3000);
}

window.addToCart = (product) => {
    showToast(product + " ditambahkan ke keranjang");
};

document.getElementById("contactForm").addEventListener("submit", async e => {
    e.preventDefault();

    await addDoc(collection(db, "messages"), {
        name: e.target[0].value,
        email: e.target[1].value,
        message: e.target[2].value,
        createdAt: new Date()
    });

    showToast("Pesan berhasil dikirim 💖");
    e.target.reset();
});

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
