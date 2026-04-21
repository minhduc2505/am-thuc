// ===== SLIDER =====
const images = [
    "banner1.jpg",
    "banner2.jpg",
    "banner3.png"
];

// preload
images.forEach(src => {
    const img = new Image();
    img.src = src;
});

const slides = document.getElementById("slides");
let index = 0;
const total = 3;

setInterval(() => {
    index = (index + 1) % total;
    slides.style.transform = `translateX(-${index * 100}%)`;
}, 4000);


// ===== DARK MODE (SWITCH MỚI) =====
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("change", function () {
    document.body.classList.toggle("dark");
});