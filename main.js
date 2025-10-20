// Typed.js initialization for the "And I am a..." text
var typed = new Typed(".text", {
    strings: ["<i>Web Developer</i>", "<i>Frontend Developer</i>", "<i>Python Programmer</i>"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Tech Icon rotation script


// Set initial state after a small delay for smoother load, then start interval
setTimeout(() => {
    techIcon.src = techData[current].src;
    techLabel.textContent = techData[current].label;
    techIcon.style.opacity = 1;
    techLabel.style.opacity = 1;
}, 300); // Initial delay to show first image

setInterval(() => {
    techIcon.style.opacity = 0; // Fade out
    techLabel.style.opacity = 0; // Fade out

    setTimeout(() => {
        current = (current + 1) % techData.length;
        techIcon.src = techData[current].src;
        techLabel.textContent = techData[current].label;
        techIcon.style.opacity = 1; // Fade in
        techLabel.style.opacity = 1; // Fade in
    }, 500); // Wait for fade-out to complete before changing and fading in
}, 2500); // Total interval: 2 seconds for display + 0.5 seconds for fade-out/in

// Removed the custom typing effect for `.text-animation` as Typed.js is handling it.
// The code below is removed because it conflicts with Typed.js:
/*
document.addEventListener('DOMContentLoaded', function() {
    const textElement = document.querySelector('.text-animation'); // This element doesn't exist for typing
    const textToType = "Frontend Developer";
    let charIndex = 0;
    let isDeleting = false;
    let delay = 150;

    function type() {
        const currentText = textToType.substring(0, charIndex);
        textElement.textContent = currentText;

        if (!isDeleting && charIndex < textToType.length) {
            charIndex++;
            delay = 150;
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            delay = 50;
        }

        if (!isDeleting && charIndex === textToType.length) {
            delay = 1000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            delay = 500;
        }

        setTimeout(type, delay);
    }

    if (textElement) {
        textElement.style.animation = 'none';
        textElement.style.borderRight = '.15em solid #0ef';
        setTimeout(type, delay);
    }
});
*/