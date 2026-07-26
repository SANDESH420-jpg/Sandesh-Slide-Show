// =========================================
// Responsive Image Slider
// Author: Sandesh Chaudhary
// =========================================

// Select elements
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

// Current slide index
let currentIndex = 0;

// Total number of slides
const totalSlides = images.length;

// -----------------------------------------
// Create indicator dots dynamically
// -----------------------------------------

images.forEach((_, index) => {

    const dot = document.createElement("span");

    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    // Click on dot
    dot.addEventListener("click", () => {

        currentIndex = index;

        updateSlider();

    });

    dotsContainer.appendChild(dot);

});

// Select all dots
const dots = document.querySelectorAll(".dot");

// -----------------------------------------
// Update Slider Position
// -----------------------------------------

const updateSlider = () => {

    slides.style.transform = `translateX(-${currentIndex * 100}%)`;

    updateDots();

};

// -----------------------------------------
// Update Active Dot
// -----------------------------------------

const updateDots = () => {

    dots.forEach(dot => {

        dot.classList.remove("active");

    });

    dots[currentIndex].classList.add("active");

};

// -----------------------------------------
// Next Button
// -----------------------------------------

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= totalSlides) {

        currentIndex = 0; // Infinite Loop

    }

    updateSlider();

});

// -----------------------------------------
// Previous Button
// -----------------------------------------

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = totalSlides - 1; // Infinite Loop

    }

    updateSlider();

});

// -----------------------------------------
// Keyboard Navigation
// -----------------------------------------

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        nextBtn.click();

    }

    if (event.key === "ArrowLeft") {

        prevBtn.click();

    }

});

// -----------------------------------------
// Auto Slide (Every 4 Seconds)
// -----------------------------------------

let autoSlide = setInterval(() => {

    nextBtn.click();

}, 4000);

// Pause Auto Slide on Mouse Hover

const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", () => {

    clearInterval(autoSlide);

});

// Resume Auto Slide

slider.addEventListener("mouseleave", () => {

    autoSlide = setInterval(() => {

        nextBtn.click();

    }, 4000);

});