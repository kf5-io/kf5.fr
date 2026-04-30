// Animation du texte KF5 avec variantes
const textElement = document.getElementById("kf5-text");
const variants = ["☁️ KF5", "⚡ KF5", "🍂 KF5"];
let variantIndex = 0;
let index = 0;
let isDeleting = false;

function type() {
    if (!isDeleting && index < variants[variantIndex].length) {
        textElement.textContent += variants[variantIndex][index];
        index++;
        setTimeout(type, 200);
    } else if (isDeleting && index > 0) {
        textElement.textContent = variants[variantIndex].substring(0, index - 1);
        index--;
        setTimeout(type, 100);
    } else if (!isDeleting && index === variants[variantIndex].length) {
        setTimeout(() => {
            isDeleting = true;
            setTimeout(type, 250); // Délai réduit
        }, 500); // Délai réduit
    } else if (isDeleting && index === 0) {
        isDeleting = false;
        variantIndex = (variantIndex + 1) % variants.length;
        setTimeout(type, 250); // Délai réduit
    }
}

// Lancer l'animation du texte
type();

// Fonction pour basculer en Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const themeIcon = document.getElementById("theme-icon");
    themeIcon.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}
