
// =========================================
// PAPDC 2027
// POSTER LIGHTBOX, NAVIGATION & STAR FIELD
// =========================================


// 1. RANDOM STAR GENERATOR

const starField = document.createElement("div");

starField.className = "star-field";

document.body.prepend(starField);


const totalStars = 75;

const starColors = [
    "#FFFFFF",
    "#55D5FF",
    "#A78BFA"
];


for (let i = 0; i < totalStars; i++) {

    const star = document.createElement("span");

    star.className = "star";

    const size = Math.random() * 1.5 + 1;

    const positionX = Math.random() * 100;
    const positionY = Math.random() * 100;

    const delay = Math.random() * 9;

    const duration = Math.random() * 1.7 + 2.8;

    const opacity = Math.random() * 0.15 + 0.60;

    const dimOpacity = opacity * 0.30;

    const brightOpacity = Math.min(opacity + 0.15, 0.85);

    const color =
        starColors[
            Math.floor(Math.random() * starColors.length)
        ];


    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-x", `${positionX}%`);
    star.style.setProperty("--star-y", `${positionY}%`);
    star.style.setProperty("--star-delay", `${delay}s`);
    star.style.setProperty("--star-duration", `${duration}s`);
    star.style.setProperty("--star-opacity", opacity);
    star.style.setProperty("--star-dim", dimOpacity);
    star.style.setProperty("--star-bright", brightOpacity);
    star.style.setProperty("--star-color", color);

    starField.appendChild(star);

}


// =========================================
// 2. POSTER LIGHTBOX
// =========================================

const posterTrigger = document.getElementById("posterTrigger");

const posterModal = document.getElementById("posterModal");

const closeModal = document.getElementById("closeModal");


posterTrigger.addEventListener("click", function () {

    posterModal.classList.add("active");

});


closeModal.addEventListener("click", function () {

    posterModal.classList.remove("active");

});


posterModal.addEventListener("click", function (event) {

    if (event.target === posterModal) {

        posterModal.classList.remove("active");

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        posterModal.classList.remove("active");

    }

});


// =========================================
// 3. NAVIGATION STAGGERED SLIDE IN
// =========================================

const navigationItems = document.querySelectorAll(
    ".navigation-links > .nav-card, .navigation-links > .nav-dropdown"
);


navigationItems.forEach((item, index) => {

    item.animate(

        [
            {
                translate: "100px 0",
                opacity: 0
            },

            {
                translate: "0 0",
                opacity: 1
            }
        ],

        {
            duration: 800,
            delay: index * 300,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both"
        }

    );

});


// =========================================
// 4. DROPDOWN CLICK SUPPORT
// =========================================

const dropdowns = document.querySelectorAll(".nav-dropdown");


dropdowns.forEach((dropdown) => {

    const trigger = dropdown.querySelector(".nav-dropdown-trigger");

    trigger.addEventListener("click", function () {

        const isOpen = dropdown.classList.contains("is-open");


        // Close other dropdowns first

        dropdowns.forEach((otherDropdown) => {

            otherDropdown.classList.remove("is-open");

            otherDropdown
                .querySelector(".nav-dropdown-trigger")
                .setAttribute("aria-expanded", "false");

        });


        // Toggle the selected dropdown

        if (!isOpen) {

            dropdown.classList.add("is-open");

            trigger.setAttribute("aria-expanded", "true");

        }

    });

});


// =========================================
// 5. CLOSE DROPDOWN WHEN CLICKING OUTSIDE
// =========================================

document.addEventListener("click", function (event) {

    dropdowns.forEach((dropdown) => {

        if (!dropdown.contains(event.target)) {

            dropdown.classList.remove("is-open");

            dropdown
                .querySelector(".nav-dropdown-trigger")
                .setAttribute("aria-expanded", "false");

        }

    });

});


// =========================================
// 6. CLOSE DROPDOWN WITH ESCAPE
// =========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        dropdowns.forEach((dropdown) => {

            dropdown.classList.remove("is-open");

            dropdown
                .querySelector(".nav-dropdown-trigger")
                .setAttribute("aria-expanded", "false");

        });

    }

});


// =========================================
// 7. PREVENT EMPTY PLACEHOLDER LINKS
// =========================================

const placeholderLinks = document.querySelectorAll(
    "[data-placeholder-link]"
);


placeholderLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        if (link.getAttribute("href") === "#") {

            event.preventDefault();

        }

    });

});
