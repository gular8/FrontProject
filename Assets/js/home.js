// ================= HERO SLIDER =================

const heroSlides = document.querySelectorAll(".hero-slide");

const heroDots = document.querySelectorAll(".hero-dot");

const heroSlider = document.querySelector(".hero-slider");

let currentHeroSlide = 0;

function showHeroSlide(index) {

    if (index >= heroSlides.length) {

        index = 0;
    }

    if (index < 0) {

        index = heroSlides.length - 1;
    }

    heroSlides.forEach(slide => {

        slide.classList.remove("active");

        slide.inert = true;
    });

    heroDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");
    });

    heroSlides[index].classList.add("active");

    heroSlides[index].inert = false;

    heroDots[index].classList.add("active");

    heroDots[index].setAttribute("aria-pressed", "true");

    currentHeroSlide = index;
}


// ================= HERO DOT EVENTS =================

heroDots.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        showHeroSlide(index);

    });
});


// ================= HERO KEYBOARD EVENTS =================

heroSlider.addEventListener("keydown", function (event) {

    if (event.key === "ArrowRight") {

        showHeroSlide(currentHeroSlide + 1);
    }

    if (event.key === "ArrowLeft") {

        showHeroSlide(currentHeroSlide - 1);
    }
});


// ================= CUSTOMER REVIEWS CAROUSEL =================

const reviewCarousel = document.querySelector(".review-carousel");

const reviewTrack = document.querySelector(".review-track");

const reviewSlides = document.querySelectorAll(".review-slide");

const reviewDots = document.querySelectorAll(".review-dot");

let currentReview = 0;

function showReview(index) {

    if (index >= reviewSlides.length) {

        index = 0;
    }

    if (index < 0) {

        index = reviewSlides.length - 1;
    }

    reviewTrack.style.transform =
        "translateX(-" + index * 100 + "%)";

    reviewDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");
    });

    reviewDots[index].classList.add("active");

    reviewDots[index].setAttribute("aria-pressed", "true");

    reviewSlides.forEach((slide, slideIndex) => {

        slide.setAttribute(
            "aria-hidden",
            slideIndex !== index
        );

    });

    currentReview = index;
}


// ================= REVIEW DOT EVENTS =================

reviewDots.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        showReview(index);

    });
});


// ================= REVIEW KEYBOARD EVENTS =================

reviewCarousel.addEventListener("keydown", function (event) {

    if (event.key === "ArrowRight") {

        showReview(currentReview + 1);
    }

    if (event.key === "ArrowLeft") {

        showReview(currentReview - 1);
    }
});


// ================= SWIPE FUNCTION =================

function enableSwipe(element, nextFunction, previousFunction) {

    let startX = null;

    element.addEventListener("pointerdown", function (event) {

        if (event.target.closest("a, button")) {

            return;
        }

        startX = event.clientX;

        element.setPointerCapture(event.pointerId);
    });

    element.addEventListener("pointerup", function (event) {

        if (startX === null) {

            return;
        }

        let endX = event.clientX;

        let difference = endX - startX;

        if (difference < -40) {

            nextFunction();

        } else if (difference > 40) {

            previousFunction();
        }

        startX = null;
    });

    element.addEventListener("pointercancel", function () {

        startX = null;

    });
}


// ================= HERO SWIPE =================

enableSwipe(

    heroSlider,

    function () {

        showHeroSlide(currentHeroSlide + 1);
    },

    function () {

        showHeroSlide(currentHeroSlide - 1);
    }
);


// ================= CUSTOMER REVIEW SWIPE =================

enableSwipe(

    reviewCarousel,

    function () {

        showReview(currentReview + 1);
    },

    function () {

        showReview(currentReview - 1);
    }
);


// ================= PRODUCT SEARCH =================

const searchMessage = document.getElementById("search-message");

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let searchValue = searchInput.value.trim().toLowerCase();

    let foundCount = 0;

    productCards.forEach(card => {

        let productName = card.querySelector("h3")
            .textContent
            .trim()
            .toLowerCase();

        if (productName.includes(searchValue)) {

            card.hidden = false;

            foundCount++;

        } else {

            card.hidden = true;
        }
    });

    if (foundCount === 0) {

        searchMessage.textContent = "No products found.";

    } else {

        searchMessage.textContent = "";
    }

    document.getElementById("products").scrollIntoView();

    searchForm.classList.remove("active");
});


// ================= BLOG READ MORE =================

const blogDetails = document.querySelectorAll(".blog-content details");

blogDetails.forEach(detail => {

    detail.addEventListener("toggle", function () {

        const summary = this.querySelector("summary");

        if (this.open) {

            summary.textContent = "Read Less";

        } else {

            summary.textContent = "Read More";
        }
    });
});


// ================= NEWSLETTER =================

const newsletterForm = document.getElementById("newsletter-form");

const newsletterMessage = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    newsletterMessage.textContent =
        "Demo only. No email was sent.";

    newsletterForm.reset();
});


// ================= INITIAL LOAD =================

showHeroSlide(0);

showReview(0);