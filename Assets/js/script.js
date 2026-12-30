// ======================================================
// ================= PRODUCT DATA =======================
// ======================================================

const products = [

    {
        id: 1,
        name: "Holiday Candle",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/candle.jpg",
        isNew: true
    },

    {
        id: 2,
        name: "Christmas Tree",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/yolka.jpg",
        isNew: false
    },

    {
        id: 3,
        name: "Santa Claus Doll",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/saxtaBaba.jpg",
        isNew: false
    },

    {
        id: 4,
        name: "Holiday Cap",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/redCap.jpg",
        isNew: true
    },

    {
        id: 5,
        name: "Holiday Doll",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/cuteSnowman.jpg",
        isNew: false
    },

    {
        id: 6,
        name: "Holiday Candle",
        category: "Catalog",
        price: 38,
        image: "./Assets/images/3candles.jpg",
        isNew: false
    }

];


// ======================================================
// ================= CUSTOMER REVIEW DATA ===============
// ======================================================

const reviews = [

    {
        id: 1,
        fullName: "Betty Moore",
        image: "./Assets/images/customerReview.jpg",
        description: "But I must explain how this mistaken idea of denouncing pleasure and praising pain came about, and give you a complete account of the system."
    },

    {
        id: 2,
        fullName: "Betty Moore",
        image: "./Assets/images/customerReview.jpg",
        description: "The Christmas decorations were beautiful. Every detail made our holiday celebration feel warm, memorable and special."
    },

    {
        id: 3,
        fullName: "Betty Moore",
        image: "./Assets/images/customerReview.jpg",
        description: "I loved the collection of Christmas gifts. The candles and decorations made our home look wonderful during the holidays."
    }

];


// ======================================================
// ================= BLOG DATA ==========================
// ======================================================

const blogs = [

    {
        id: 1,
        title: "If you are going to use a passage.",
        image: "./Assets/images/blog-1.jpg",
        date: "25 May 2017",
        description: "Before choosing a passage of Lorem Ipsum, read it carefully to make sure no unexpected words appear in the middle of the text.",
        additionalText: "Discover thoughtful gifts and Christmas decoration ideas that will make your holiday celebration unforgettable."
    },

    {
        id: 2,
        title: "Ut enim ad minima veniam, quis.",
        image: "./Assets/images/blog-2.jpg",
        date: "25 May 2017",
        description: "Before choosing a passage of Lorem Ipsum, read it carefully to make sure no unexpected words appear in the middle of the text.",
        additionalText: "Make your holiday celebration more memorable with handmade gifts, beautiful candles and colorful decorations."
    },

    {
        id: 3,
        title: "At vero eos et accusamus et iusto",
        image: "./Assets/images/cuteBaby.jpg",
        date: "25 May 2017",
        description: "Before choosing a passage of Lorem Ipsum, read it carefully to make sure no unexpected words appear in the middle of the text.",
        additionalText: "Celebrate the holidays with family, friends and festive decorations that bring happiness into your home."
    }

];


// ======================================================
// ================= LOCAL STORAGE ======================
// ======================================================

function getStoredProducts(key) {

    try {

        const data = localStorage.getItem(key);

        if (data === null) {
            return [];
        }

        const storedProducts = JSON.parse(data);

        if (!Array.isArray(storedProducts)) {
            return [];
        }

        const validProducts = storedProducts.filter(product => {

            return product &&
                typeof product.id === "number" &&
                typeof product.name === "string" &&
                Number.isFinite(product.price) &&
                typeof product.image === "string";

        });


        // Check Saved Quantities

        if (key === "cart") {

            validProducts.forEach(product => {

                if (
                    !Number.isInteger(product.quantity) ||
                    product.quantity < 1
                ) {
                    product.quantity = 1;
                }

            });

        }

        return validProducts;

    } catch {

        return [];

    }

}


// Get Saved Cart And Wishlist

let cart = getStoredProducts("cart");

let wishlist = getStoredProducts("wishlist");


// Save Cart

function saveCart() {

    try {

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

    } catch {

        alert("Cart could not be saved.");

    }

}


// Save Wishlist

function saveWishlist() {

    try {

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );

    } catch {

        alert("Wishlist could not be saved.");

    }

}


// ======================================================
// ================= COMMON ELEMENTS ====================
// ======================================================

const navbar =
    document.querySelector(".navbar");

const navWrapper =
    document.querySelector(".nav-wrapper");

const menuBtn =
    document.getElementById("menu-btn");

const navList =
    document.querySelector(".nav-list");

const pagesBtn =
    document.querySelector(".pages-btn");

const pagesMenu =
    pagesBtn?.closest(".dropdown");

const blogMenu =
    document.querySelector(".blog-menu");

const blogToggle =
    document.querySelector(".blog-toggle");

const blogDropdown =
    document.querySelector(".blog-dropdown");

const backToTop =
    document.getElementById("back-to-top");

const searchBtn =
    document.getElementById("search-btn");

const searchForm =
    document.getElementById("search-form");

const searchInput =
    document.getElementById("search-input");

const searchMessage =
    document.getElementById("search-message");

const cartCount =
    document.getElementById("cart-count");

const wishlistCount =
    document.getElementById("wishlist-count");

const shoppingPanel =
    document.getElementById("shopping-panel");

const panelTitle =
    document.getElementById("panel-title");

const panelItems =
    document.getElementById("panel-items");

const panelTotal =
    document.getElementById("panel-total");

const closePanel =
    document.getElementById("close-panel");


// ======================================================
// ================= HOME ELEMENTS ======================
// ======================================================

const featuredProducts =
    document.getElementById("featured-products");

const reviewTrack =
    document.getElementById("review-track");

const reviewDotsContainer =
    document.getElementById("review-dots");

const blogWrapper =
    document.getElementById("blog-wrapper");

const heroSlider =
    document.querySelector(".hero-slider");

const heroSlides =
    document.querySelectorAll(".hero-slide");

const heroDots =
    document.querySelectorAll(".hero-dot");

const reviewCarousel =
    document.querySelector(".review-carousel");

const newsletterForm =
    document.getElementById("newsletter-form");

const newsletterMessage =
    document.getElementById("newsletter-message");


// ======================================================
// ================= COMMON VARIABLES ===================
// ======================================================

const mobileScreen = window.matchMedia(
    "(max-width: 991px)"
);

const desktopHover = window.matchMedia(
    "(min-width: 992px) and (hover: hover)"
);

let currentHeroSlide = 0;

let currentReview = 0;

let activePanel = "";


// ======================================================
// ================= STICKY HEADER ======================
// ======================================================

function updateHeader() {

    if (navbar) {

        if (navbar.getBoundingClientRect().top <= 0) {

            navbar.classList.add("fixed");

        } else {

            navbar.classList.remove("fixed");

        }

    }


    // Back To Top Button

    if (backToTop) {

        if (window.scrollY > 350) {

            backToTop.classList.add("active");

        } else {

            backToTop.classList.remove("active");

        }

    }

}


window.addEventListener("scroll", updateHeader);

window.addEventListener("resize", updateHeader);


// ======================================================
// ================= BACK TO TOP ========================
// ======================================================

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


// ======================================================
// ================= MOBILE MENU HEIGHT =================
// ======================================================

function updateMobileMenuHeight() {

    if (!navList || !navWrapper) {
        return;
    }


    if (
        mobileScreen.matches &&
        navList.classList.contains("open")
    ) {

        const menuHeight =
            navList.getBoundingClientRect().height;

        navWrapper.style.setProperty(
            "--mobile-menu-height",
            `${menuHeight}px`
        );

    } else {

        navWrapper.style.setProperty(
            "--mobile-menu-height",
            "0px"
        );

    }

}


// Automatically Update Menu Background Height

if (navList && typeof ResizeObserver !== "undefined") {

    const menuObserver = new ResizeObserver(function () {

        updateMobileMenuHeight();

    });

    menuObserver.observe(navList);

}


window.addEventListener(
    "resize",
    updateMobileMenuHeight
);


// ======================================================
// ================= DROPDOWN ELEMENTS ==================
// ======================================================

const navigationDropdowns = navList
    ? navList.querySelectorAll(
        ":scope > .dropdown, :scope > .blog-menu"
    )
    : [];


// ======================================================
// ================= CLOSE SEARCH =======================
// ======================================================

function closeSearch() {

    if (searchForm) {

        searchForm.classList.remove("active");

    }

    if (searchBtn) {

        searchBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


// ======================================================
// ================= CLOSE SINGLE DROPDOWN ==============
// ======================================================

function closeDropdown(dropdown) {

    if (!dropdown) {
        return;
    }

    dropdown.classList.remove("open");


    const toggleButton = dropdown.querySelector(
        ":scope > .submenu-toggle"
    );

    const mainButton = dropdown.querySelector(
        ":scope > .pages-btn, :scope > .blog-toggle"
    );


    if (toggleButton) {

        toggleButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    if (mainButton) {

        mainButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


// ======================================================
// ================= CLOSE ALL DROPDOWNS ================
// ======================================================

function closeDropdowns() {

    navigationDropdowns.forEach(dropdown => {

        closeDropdown(dropdown);

    });

    updateMobileMenuHeight();

}


// ======================================================
// ================= OPEN DROPDOWN ======================
// ======================================================

function openDropdown(dropdown) {

    if (!dropdown) {
        return;
    }


    // Close Other Dropdowns

    closeDropdowns();

    closeSearch();


    // Open Selected Dropdown

    dropdown.classList.add("open");


    const toggleButton = dropdown.querySelector(
        ":scope > .submenu-toggle"
    );

    const mainButton = dropdown.querySelector(
        ":scope > .pages-btn, :scope > .blog-toggle"
    );


    if (toggleButton) {

        toggleButton.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    if (mainButton) {

        mainButton.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    requestAnimationFrame(updateMobileMenuHeight);

}


// ======================================================
// ================= TOGGLE DROPDOWN ====================
// ======================================================

function toggleDropdown(dropdown) {

    if (!dropdown) {
        return;
    }


    const isOpen = dropdown.classList.contains("open");


    if (isOpen) {

        closeDropdown(dropdown);

    } else {

        openDropdown(dropdown);

    }


    requestAnimationFrame(updateMobileMenuHeight);

}


// ======================================================
// ================= CREATE PLUS MINUS BUTTONS ==========
// ======================================================

function createSubmenuButtons() {

    navigationDropdowns.forEach((dropdown, index) => {

        const submenu = dropdown.querySelector(
            ":scope > .dropdown-menu, :scope > .blog-dropdown"
        );

        const mainLink = dropdown.querySelector(
            ":scope > a, :scope > .pages-btn"
        );


        if (!submenu || !mainLink) {
            return;
        }


        // Create Unique Dropdown ID

        if (!submenu.id) {

            submenu.id = "submenu-" + (index + 1);

        }


        // Check Existing Toggle Button

        let toggleButton = dropdown.querySelector(
            ":scope > .submenu-toggle"
        );


        // Create Mobile Plus And Minus Button

        if (!toggleButton) {

            toggleButton = document.createElement("button");

            toggleButton.type = "button";

            toggleButton.className = "submenu-toggle";

            dropdown.insertBefore(
                toggleButton,
                submenu
            );

        }


        // Accessibility Attributes

        toggleButton.setAttribute(
            "aria-label",
            "Toggle " + mainLink.textContent.trim() + " menu"
        );

        toggleButton.setAttribute(
            "aria-expanded",
            "false"
        );

        toggleButton.setAttribute(
            "aria-controls",
            submenu.id
        );


        // Mobile Plus Minus Click

        toggleButton.addEventListener("click", function (event) {

            event.preventDefault();

            event.stopPropagation();

            toggleDropdown(dropdown);

        });


        // Pages And Blog Main Button Click

        if (
            mainLink.classList.contains("pages-btn") ||
            mainLink.classList.contains("blog-toggle")
        ) {

            mainLink.setAttribute(
                "aria-expanded",
                "false"
            );

            mainLink.setAttribute(
                "aria-controls",
                submenu.id
            );


            mainLink.addEventListener("click", function (event) {

                event.preventDefault();

                if (
                    desktopHover.matches &&
                    event.detail > 0
                ) {

                    openDropdown(dropdown);

                } else {

                    toggleDropdown(dropdown);

                }

            });

        }


        // Desktop Mouse Enter

        dropdown.addEventListener("mouseenter", function () {

            if (desktopHover.matches) {

                openDropdown(dropdown);

            }

        });


        // Desktop Mouse Leave

        dropdown.addEventListener("mouseleave", function () {

            if (
                desktopHover.matches &&
                !submenu.contains(document.activeElement)
            ) {

                closeDropdown(dropdown);

            }

        });


        // Keyboard Navigation

        mainLink.addEventListener("keydown", function (event) {

            if (event.key === "ArrowDown") {

                event.preventDefault();

                openDropdown(dropdown);


                const firstLink = submenu.querySelector(
                    "a, button"
                );

                if (firstLink) {

                    firstLink.focus();

                }

            }

        });


        // Close Dropdown When Keyboard Focus Leaves

        dropdown.addEventListener("focusout", function (event) {

            if (
                !mobileScreen.matches &&
                !dropdown.contains(event.relatedTarget)
            ) {

                closeDropdown(dropdown);

            }

        });

    });

}


// ======================================================
// ================= OPEN MOBILE MENU ===================
// ======================================================

function openMenu() {

    if (!menuBtn || !navList) {
        return;
    }


    closeSearch();

    navList.classList.add("open");


    menuBtn.setAttribute(
        "aria-expanded",
        "true"
    );

    menuBtn.setAttribute(
        "aria-label",
        "Close menu"
    );


    // Change Burger Icon To Close Icon

    const icon = menuBtn.querySelector("i");

    if (icon) {

        icon.className = "fa-solid fa-xmark";

    }


    requestAnimationFrame(updateMobileMenuHeight);

}


// ======================================================
// ================= CLOSE MOBILE MENU ==================
// ======================================================

function closeMenu() {

    closeDropdowns();


    if (!menuBtn || !navList) {
        return;
    }


    navList.classList.remove("open");


    menuBtn.setAttribute(
        "aria-expanded",
        "false"
    );

    menuBtn.setAttribute(
        "aria-label",
        "Open menu"
    );


    // Restore Burger Icon

    const icon = menuBtn.querySelector("i");

    if (icon) {

        icon.className = "fa-solid fa-bars";

    }


    updateMobileMenuHeight();

}


// ======================================================
// ================= BURGER MENU CLICK ==================
// ======================================================

if (menuBtn && navList) {

    menuBtn.addEventListener("click", function (event) {

        event.preventDefault();

        const isOpen = navList.classList.contains("open");


        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });

}


// ======================================================
// ================= NAVIGATION LINK CLICK ==============
// ======================================================

if (navList) {

    const navigationLinks = navList.querySelectorAll("a");


    navigationLinks.forEach(link => {

        link.addEventListener("click", function () {

            // Keep Dropdown Toggle Open

            if (this.classList.contains("blog-toggle")) {

                return;

            }


            // Close Menu After Navigation

            closeMenu();

            closeSearch();

        });

    });

}


// ======================================================
// ================= RESPONSIVE MENU RESET ==============
// ======================================================

mobileScreen.addEventListener("change", function () {

    closeMenu();

    closeSearch();

    updateHeader();

    updateMobileMenuHeight();

});


// ======================================================
// ================= SEARCH BUTTON ======================
// ======================================================

if (searchBtn && searchForm && searchInput) {

    searchBtn.addEventListener("click", function () {

        const isOpen = searchForm.classList.contains(
            "active"
        );


        closeMenu();


        if (isOpen) {

            closeSearch();

            return;

        }


        searchForm.classList.add("active");


        searchBtn.setAttribute(
            "aria-expanded",
            "true"
        );


        searchInput.focus();

    });

}


// ======================================================
// ================= OUTSIDE CLICK ======================
// ======================================================

document.addEventListener("click", function (event) {

    // Close Search

    if (!event.target.closest(".search-wrapper")) {

        closeSearch();

    }


    // Close Mobile Menu

    if (!event.target.closest(".navbar")) {

        closeMenu();

    }


    // Close Dropdowns

    if (
        !event.target.closest(".dropdown") &&
        !event.target.closest(".blog-menu") &&
        !event.target.closest("#menu-btn")
    ) {

        closeDropdowns();

    }

});


// ======================================================
// ================= ESCAPE KEY =========================
// ======================================================

document.addEventListener("keydown", function (event) {

    if (event.key !== "Escape") {
        return;
    }


    // Close Shopping Panel

    if (shoppingPanel && shoppingPanel.open) {

        shoppingPanel.close();

        return;

    }


    // Close Search

    if (searchForm?.classList.contains("active")) {

        closeSearch();

        searchBtn?.focus();

        return;

    }


    // Close Open Dropdown

    const openedDropdown = navList?.querySelector(
        ".dropdown.open, .blog-menu.open"
    );


    if (openedDropdown) {

        closeDropdown(openedDropdown);


        if (mobileScreen.matches) {

            openedDropdown.querySelector(
                ".submenu-toggle"
            )?.focus();

        } else {

            document.activeElement?.blur();

        }

        return;

    }


    // Close Mobile Menu

    if (navList?.classList.contains("open")) {

        closeMenu();

        menuBtn?.focus();

    }

});


// ======================================================
// ================= DISPLAY PRODUCTS ===================
// ======================================================

function displayProducts(productList) {

    if (!featuredProducts) {
        return;
    }

    featuredProducts.innerHTML = "";


    productList.forEach(product => {

        const isFavorite = wishlist.some(item => {

            return item.id === product.id;

        });


        const heartClass = isFavorite
            ? "fa-solid fa-heart"
            : "fa-regular fa-heart";


        const activeClass = isFavorite ? "active" : "";


        const newLabel = product.isNew
            ? '<span class="product-label">New</span>'
            : "";


        featuredProducts.innerHTML += `

            <article class="product-card"
                     data-id="${product.id}">

                <div class="product-image">

                    <a href="./product-details.html?id=${product.id}">

                        <img src="${product.image}"
                             alt="${product.name}"
                             width="370"
                             height="440"
                             loading="lazy">

                    </a>

                    <button type="button"
                            class="wishlist-icon ${activeClass}"
                            aria-label="Wishlist ${product.name}"
                            aria-pressed="${isFavorite}">

                        <i class="${heartClass}"></i>

                    </button>

                    ${newLabel}

                </div>

                <div class="product-content">

                    <div class="product-info">

                        <div>

                            <h3>

                                <a href="./product-details.html?id=${product.id}">

                                    ${product.name}

                                </a>

                            </h3>

                            <a href="./shop.html"
                               class="category">

                                ${product.category}

                            </a>

                        </div>

                        <data class="product-price"
                              value="${product.price}">

                            $${product.price}

                        </data>

                    </div>

                    <button type="button"
                            class="add-cart-btn">

                        Add to Cart

                    </button>

                </div>

            </article>

        `;

    });

}


// ======================================================
// ================= GET PRODUCT BY ID ==================
// ======================================================

function getProductById(id) {

    return products.find(product => {

        return product.id === id;

    });

}


// ======================================================
// ================= HOME PRODUCT SEARCH ================
// ======================================================

function searchHomeProducts(value) {

    const searchValue = value.trim().toLowerCase();


    const filteredProducts = products.filter(product => {

        return product.name
            .toLowerCase()
            .includes(searchValue);

    });


    displayProducts(filteredProducts);


    if (searchMessage) {

        if (filteredProducts.length === 0) {

            searchMessage.textContent = "No products found.";

        } else {

            searchMessage.textContent = "";

        }

    }

}


if (searchForm && featuredProducts && searchInput) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        searchHomeProducts(searchInput.value);

        closeSearch();


        const productsSection =
            document.getElementById("products");


        if (productsSection) {

            productsSection.scrollIntoView({

                behavior: "smooth"

            });

        }

    });


    // Restore All Products

    searchInput.addEventListener("input", function () {

        if (this.value.trim() === "") {

            searchHomeProducts("");

        }

    });

}


// ======================================================
// ================= HERO SLIDER ========================
// ======================================================

function showHeroSlide(index) {

    if (heroSlides.length === 0) {
        return;
    }


    // Go To First Slide

    if (index >= heroSlides.length) {
        index = 0;
    }


    // Go To Last Slide

    if (index < 0) {
        index = heroSlides.length - 1;
    }


    // Remove Active Class From Slides

    heroSlides.forEach(slide => {

        slide.classList.remove("active");

        slide.setAttribute("aria-hidden", "true");

        slide.inert = true;

    });


    // Remove Active Class From Dots

    heroDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");

    });


    // Activate Selected Slide

    heroSlides[index].classList.add("active");

    heroSlides[index].setAttribute(
        "aria-hidden",
        "false"
    );

    heroSlides[index].inert = false;


    // Activate Selected Dot

    if (heroDots[index]) {

        heroDots[index].classList.add("active");

        heroDots[index].setAttribute(
            "aria-pressed",
            "true"
        );

    }


    currentHeroSlide = index;

}


// Next Hero Slide

function nextHeroSlide() {

    showHeroSlide(currentHeroSlide + 1);

}


// Previous Hero Slide

function previousHeroSlide() {

    showHeroSlide(currentHeroSlide - 1);

}


// Hero Dot Events

heroDots.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        showHeroSlide(index);

    });

});


// Hero Keyboard Events

if (heroSlider) {

    heroSlider.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            nextHeroSlide();

        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            previousHeroSlide();

        }

    });

}


// Optional Automatic Hero Slider

// if (heroSlider) {
//     setInterval(nextHeroSlide, 5000);
// }


// ======================================================
// ================= DISPLAY CUSTOMER REVIEWS ===========
// ======================================================

function displayReviews() {

    if (!reviewTrack) {
        return;
    }

    reviewTrack.innerHTML = "";


    reviews.forEach(review => {

        reviewTrack.innerHTML += `

            <figure class="review-slide"
                    data-id="${review.id}">

                <img src="${review.image}"
                     alt="${review.fullName}"
                     width="114"
                     height="114"
                     draggable="false">

                <blockquote>

                    ${review.description}

                </blockquote>

                <figcaption>

                    ${review.fullName}

                </figcaption>

            </figure>

        `;

    });

}


// ======================================================
// ================= CREATE REVIEW DOTS =================
// ======================================================

function createReviewDots() {

    if (!reviewDotsContainer) {
        return;
    }

    reviewDotsContainer.innerHTML = "";


    reviews.forEach((review, index) => {

        const dot = document.createElement("button");

        dot.type = "button";

        dot.classList.add("review-dot");

        dot.setAttribute(
            "aria-label",
            "Review " + (index + 1)
        );


        dot.addEventListener("click", function () {

            showReview(index);

        });


        reviewDotsContainer.appendChild(dot);

    });

}


// ======================================================
// ================= REVIEWS CAROUSEL ===================
// ======================================================

function showReview(index) {

    if (!reviewTrack || reviews.length === 0) {
        return;
    }


    const reviewSlides =
        reviewTrack.querySelectorAll(".review-slide");

    const reviewDots =
        document.querySelectorAll(".review-dot");


    if (reviewSlides.length === 0) {
        return;
    }


    // Go To First Review

    if (index >= reviewSlides.length) {
        index = 0;
    }


    // Go To Last Review

    if (index < 0) {
        index = reviewSlides.length - 1;
    }


    // Move Carousel

    reviewTrack.style.transform =
        `translateX(-${index * 100}%)`;


    // Remove Active Class

    reviewDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");

    });


    // Activate Selected Dot

    if (reviewDots[index]) {

        reviewDots[index].classList.add("active");

        reviewDots[index].setAttribute(
            "aria-pressed",
            "true"
        );

    }


    // Update Visible Review

    reviewSlides.forEach((slide, slideIndex) => {

        slide.setAttribute(
            "aria-hidden",
            slideIndex !== index
        );

    });


    currentReview = index;

}


// Next Review

function nextReview() {

    showReview(currentReview + 1);

}


// Previous Review

function previousReview() {

    showReview(currentReview - 1);

}


// Review Keyboard Events

if (reviewCarousel) {

    reviewCarousel.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "ArrowRight") {

                event.preventDefault();

                nextReview();

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                previousReview();

            }

        }
    );

}


// Optional Automatic Review Carousel

// if (reviewCarousel) {
//     setInterval(nextReview, 5000);
// }


// ======================================================
// ================= SWIPE FUNCTION =====================
// ======================================================

function enableSwipe(element, nextFunction, previousFunction) {

    if (!element) {
        return;
    }


    let startX = null;

    let startY = null;

    let activePointer = null;


    // Mouse Or Finger Pressed

    element.addEventListener("pointerdown", function (event) {

        if (!event.isPrimary || event.button !== 0) {
            return;
        }

        if (event.target.closest("a, button, input")) {
            return;
        }


        startX = event.clientX;

        startY = event.clientY;

        activePointer = event.pointerId;


        element.setPointerCapture(event.pointerId);

    });


    // Mouse Or Finger Released

    element.addEventListener("pointerup", function (event) {

        if (
            startX === null ||
            activePointer !== event.pointerId
        ) {
            return;
        }


        const differenceX = event.clientX - startX;

        const differenceY = event.clientY - startY;


        if (Math.abs(differenceX) > Math.abs(differenceY)) {

            if (differenceX < -40) {

                nextFunction();

            } else if (differenceX > 40) {

                previousFunction();

            }

        }


        startX = null;

        startY = null;

        activePointer = null;

    });


    // Cancel Swipe

    element.addEventListener("pointercancel", function () {

        startX = null;

        startY = null;

        activePointer = null;

    });

}


// Enable Hero Swipe

enableSwipe(
    heroSlider,
    nextHeroSlide,
    previousHeroSlide
);


// Enable Review Swipe

enableSwipe(
    reviewCarousel,
    nextReview,
    previousReview
);


// ======================================================
// ================= DISPLAY BLOGS ======================
// ======================================================

function displayBlogs() {

    if (!blogWrapper) {
        return;
    }

    blogWrapper.innerHTML = "";


    blogs.forEach(blog => {

        blogWrapper.innerHTML += `

            <article class="blog-card"
                     data-id="${blog.id}">

                <div class="blog-image">

                    <img src="${blog.image}"
                         alt="${blog.title}"
                         width="370"
                         height="240"
                         loading="lazy">

                </div>

                <div class="blog-content">

                    <p class="blog-date">

                        <strong>Published on:</strong>

                        ${blog.date}

                    </p>

                    <h3>

                        ${blog.title}

                    </h3>

                    <p>

                        ${blog.description}

                    </p>

                    <details>

                        <summary>Read More</summary>

                        <p>

                            ${blog.additionalText}

                        </p>

                    </details>

                </div>

            </article>

        `;

    });


    // Read More And Read Less

    const blogDetails =
        blogWrapper.querySelectorAll("details");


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

}


// ======================================================
// ================= FIND CART PRODUCT ==================
// ======================================================

function findCartProduct(id, price, color) {

    return cart.find(product => {

        return product.id === id &&
            (price === undefined || product.price === price) &&
            (product.color || "") === (color || "");

    });

}


// ======================================================
// ================= ADD TO CART ========================
// ======================================================

function addToCart(product, quantity = 1) {

    if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {
        return;
    }


    // Check Product ID, Price And Color

    const existingProduct = findCartProduct(
        product.id,
        product.price,
        product.color
    );


    // Product Already Exists

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            ...product,

            quantity: quantity

        });

    }


    saveCart();

    updateHeaderCounts();

}


// ======================================================
// ================= REMOVE FROM CART ===================
// ======================================================

function removeFromCart(id, price, color) {

    const selectedProduct = findCartProduct(
        id,
        price,
        color
    );


    if (!selectedProduct) {
        return;
    }


    cart = cart.filter(product => {

        return product !== selectedProduct;

    });


    saveCart();

    updateHeaderCounts();

    displayCart();

}


// ======================================================
// ================= INCREASE QUANTITY ==================
// ======================================================

function increaseQuantity(id, price, color) {

    const product = findCartProduct(
        id,
        price,
        color
    );


    if (product) {

        product.quantity++;

        saveCart();

        updateHeaderCounts();

        displayCart();

    }

}


// ======================================================
// ================= DECREASE QUANTITY ==================
// ======================================================

function decreaseQuantity(id, price, color) {

    const product = findCartProduct(
        id,
        price,
        color
    );


    if (product && product.quantity > 1) {

        product.quantity--;

        saveCart();

        updateHeaderCounts();

        displayCart();

    }

}


// ======================================================
// ================= CALCULATE TOTAL PRICE ==============
// ======================================================

function calculateTotalPrice() {

    let total = 0;


    cart.forEach(product => {

        total += product.price * product.quantity;

    });


    return total;

}


// ======================================================
// ================= CALCULATE TOTAL COUNT ==============
// ======================================================

function calculateTotalCount() {

    let totalCount = 0;


    cart.forEach(product => {

        totalCount += product.quantity;

    });


    return totalCount;

}


// ======================================================
// ================= UPDATE HEADER COUNTS ===============
// ======================================================

function updateHeaderCounts() {

    if (cartCount) {

        cartCount.textContent = calculateTotalCount();

    }


    if (wishlistCount) {

        if (wishlist.length > 0) {

            wishlistCount.textContent = wishlist.length;

        } else {

            wishlistCount.textContent = "";

        }

    }

}


// ======================================================
// ================= WISHLIST ===========================
// ======================================================

function toggleWishlist(product) {

    if (!product) {
        return;
    }


    const existingProduct = wishlist.find(item => {

        return item.id === product.id;

    });


    // Remove Existing Favorite

    if (existingProduct) {

        wishlist = wishlist.filter(item => {

            return item.id !== product.id;

        });

    } else {

        // Add New Favorite

        wishlist.push({

            ...product

        });

    }


    saveWishlist();

    updateHeaderCounts();

    updateWishlistIcons();

}


// ======================================================
// ================= REMOVE FROM WISHLIST ===============
// ======================================================

function removeFromWishlist(id) {

    wishlist = wishlist.filter(product => {

        return product.id !== id;

    });


    saveWishlist();

    updateHeaderCounts();

    updateWishlistIcons();

    displayWishlist();

}


// ======================================================
// ================= UPDATE WISHLIST ICONS ==============
// ======================================================

function updateWishlistIcons() {

    const productCards =
        document.querySelectorAll(".product-card");


    productCards.forEach(card => {

        const productId = Number(card.dataset.id);

        const wishlistButton =
            card.querySelector(".wishlist-icon");


        if (!wishlistButton) {
            return;
        }


        const icon = wishlistButton.querySelector("i");


        const isFavorite = wishlist.some(product => {

            return product.id === productId;

        });


        wishlistButton.setAttribute(
            "aria-pressed",
            isFavorite
        );


        if (isFavorite) {

            wishlistButton.classList.add("active");

            if (icon) {

                icon.className = "fa-solid fa-heart";

            }

        } else {

            wishlistButton.classList.remove("active");

            if (icon) {

                icon.className = "fa-regular fa-heart";

            }

        }

    });

}


// ======================================================
// ================= CREATE PANEL ITEM ==================
// ======================================================

function createPanelItem(product, type) {

    const item = document.createElement("div");

    item.className = "panel-item";


    // Product Image

    const image = document.createElement("img");

    image.src = product.image;

    image.alt = product.name;


    // Product Information

    const info = document.createElement("div");

    info.className = "panel-info";


    // Product Name

    const title = document.createElement("h4");

    title.textContent = product.name;


    // Product Price

    const price = document.createElement("p");


    if (type === "cart") {

        price.textContent =
            `${product.quantity} x $${product.price.toFixed(2)}`;

    } else {

        price.textContent =
            `$${product.price.toFixed(2)}`;

    }


    info.append(title, price);


    // Quantity Buttons

    if (type === "cart") {

        const quantityWrapper =
            document.createElement("div");

        quantityWrapper.className = "quantity-wrapper";


        // Decrease Button

        const decreaseBtn =
            document.createElement("button");

        decreaseBtn.type = "button";

        decreaseBtn.className = "quantity-btn";

        decreaseBtn.textContent = "-";

        decreaseBtn.setAttribute(
            "aria-label",
            "Decrease quantity"
        );

        decreaseBtn.disabled = product.quantity === 1;


        decreaseBtn.addEventListener("click", function () {

            decreaseQuantity(
                product.id,
                product.price,
                product.color
            );

        });


        // Quantity Value

        const quantity = document.createElement("span");

        quantity.className = "quantity-value";

        quantity.textContent = product.quantity;


        // Increase Button

        const increaseBtn =
            document.createElement("button");

        increaseBtn.type = "button";

        increaseBtn.className = "quantity-btn";

        increaseBtn.textContent = "+";

        increaseBtn.setAttribute(
            "aria-label",
            "Increase quantity"
        );


        increaseBtn.addEventListener("click", function () {

            increaseQuantity(
                product.id,
                product.price,
                product.color
            );

        });


        quantityWrapper.append(

            decreaseBtn,
            quantity,
            increaseBtn

        );


        info.appendChild(quantityWrapper);

    }


    // Add To Cart From Wishlist

    if (type === "wishlist") {

        const addButton =
            document.createElement("button");

        addButton.type = "button";

        addButton.className = "wishlist-cart-btn";

        addButton.textContent = "Add to Cart";


        addButton.addEventListener("click", function () {

            addToCart(product);

            addButton.textContent = "Added ✓";


            setTimeout(function () {

                addButton.textContent = "Add to Cart";

            }, 1000);

        });


        info.appendChild(addButton);

    }


    // Delete Button

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";

    deleteButton.className = "remove-btn";

    deleteButton.setAttribute(
        "aria-label",
        "Remove " + product.name
    );


    deleteButton.innerHTML = `

        <i class="fa-solid fa-trash"></i>

    `;


    deleteButton.addEventListener("click", function () {

        if (type === "cart") {

            removeFromCart(
                product.id,
                product.price,
                product.color
            );

        } else {

            removeFromWishlist(product.id);

        }

    });


    // Append Elements

    item.append(image, info, deleteButton);


    return item;

}


// ======================================================
// ================= DISPLAY CART =======================
// ======================================================

function displayCart() {

    if (!panelTitle || !panelItems || !panelTotal) {
        return;
    }


    activePanel = "cart";

    panelTitle.textContent = "Shopping Cart";

    panelItems.innerHTML = "";

    panelTotal.textContent = "";


    // Empty Cart

    if (cart.length === 0) {

        panelItems.innerHTML = `

            <p class="empty-message">

                Your cart is empty.

            </p>

        `;

        return;

    }


    // Display Cart Products

    cart.forEach(product => {

        const item = createPanelItem(product, "cart");

        panelItems.appendChild(item);

    });


    // Display Total Price

    panelTotal.textContent =
        `Total: $${calculateTotalPrice().toFixed(2)}`;

}


// ======================================================
// ================= DISPLAY WISHLIST ===================
// ======================================================

function displayWishlist() {

    if (!panelTitle || !panelItems || !panelTotal) {
        return;
    }


    activePanel = "wishlist";

    panelTitle.textContent = "My Wishlist";

    panelItems.innerHTML = "";

    panelTotal.textContent = "";


    // Empty Wishlist

    if (wishlist.length === 0) {

        panelItems.innerHTML = `

            <p class="empty-message">

                Your wishlist is empty.

            </p>

        `;

        return;

    }


    // Display Wishlist Products

    wishlist.forEach(product => {

        const item = createPanelItem(
            product,
            "wishlist"
        );

        panelItems.appendChild(item);

    });

}


// ======================================================
// ================= DISPLAY ACCOUNT ====================
// ======================================================

function displayAccount() {

    if (!panelTitle || !panelItems || !panelTotal) {
        return;
    }


    activePanel = "account";

    panelTitle.textContent = "My Account";


    panelItems.innerHTML = `

        <div class="empty-message">

            <p>Guest Account</p>

            <p>
                Cart Items: ${calculateTotalCount()}
            </p>

            <p>
                Wishlist Items: ${wishlist.length}
            </p>

        </div>

    `;


    panelTotal.textContent = "";

}


// ======================================================
// ================= PRODUCT BUTTON EVENTS ==============
// ======================================================

document.addEventListener("click", function (event) {

    const addButton =
        event.target.closest(".add-cart-btn");

    const wishlistButton =
        event.target.closest(".wishlist-icon");


    if (!addButton && !wishlistButton) {
        return;
    }


    const productCard =
        event.target.closest(".product-card");


    if (!productCard) {
        return;
    }


    const productId = Number(productCard.dataset.id);

    const product = getProductById(productId);


    if (!product) {
        return;
    }


    // Add To Cart

    if (addButton) {

        addToCart(product);

        addButton.textContent = "Added ✓";


        setTimeout(function () {

            addButton.textContent = "Add to Cart";

        }, 1000);

    }


    // Add Or Remove Wishlist

    if (wishlistButton) {

        toggleWishlist(product);

    }

});


// ======================================================
// ================= OPEN SHOPPING PANEL ================
// ======================================================

const panelButtons =
    document.querySelectorAll("[data-open]");


panelButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (!shoppingPanel) {
            return;
        }


        const type = this.dataset.open;


        // Shopping Cart

        if (type === "cart") {

            displayCart();

        }


        // Wishlist

        else if (type === "wishlist") {

            displayWishlist();

        }


        // My Account

        else if (type === "account") {

            displayAccount();

        } else {

            return;

        }


        closeMenu();

        closeSearch();


        if (!shoppingPanel.open) {

            shoppingPanel.showModal();

        }

    });

});


// ======================================================
// ================= CLOSE SHOPPING PANEL ===============
// ======================================================

if (closePanel && shoppingPanel) {

    closePanel.addEventListener("click", function () {

        shoppingPanel.close();

    });


    // Close When Clicking Outside Panel

    shoppingPanel.addEventListener("click", function (event) {

        const panelPosition =
            shoppingPanel.getBoundingClientRect();


        const isOutside =

            event.clientX < panelPosition.left ||
            event.clientX > panelPosition.right ||
            event.clientY < panelPosition.top ||
            event.clientY > panelPosition.bottom;


        if (isOutside && event.target === shoppingPanel) {

            shoppingPanel.close();

        }

    });


    shoppingPanel.addEventListener("close", function () {

        activePanel = "";

    });

}


// ======================================================
// ================= NEWSLETTER =========================
// ======================================================

if (newsletterForm && newsletterMessage) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const emailInput =
            document.getElementById("newsletter-email");


        if (!emailInput) {
            return;
        }


        const email = emailInput.value.trim().toLowerCase();


        // Empty Email Validation

        if (email === "") {

            newsletterMessage.textContent =
                "Please enter your email address.";

            return;

        }


        // Email Format Validation

        if (!emailInput.checkValidity()) {

            newsletterMessage.textContent =
                "Please enter a valid email address.";

            return;

        }


        try {

            let emails = JSON.parse(
                localStorage.getItem("newsletterEmails")
            ) || [];


            if (!Array.isArray(emails)) {

                emails = [];

            }


            // Duplicate Email Validation

            if (emails.includes(email)) {

                newsletterMessage.textContent =
                    "This email is already saved on this device.";

                return;

            }


            emails.push(email);


            localStorage.setItem(
                "newsletterEmails",
                JSON.stringify(emails)
            );


            newsletterMessage.textContent =
                "Email saved locally. Demo subscription only.";


            newsletterForm.reset();

        } catch {

            newsletterMessage.textContent =
                "Email could not be saved.";

        }

    });

}


// ======================================================
// ================= STORAGE SYNCHRONIZATION ============
// ======================================================

window.addEventListener("storage", function (event) {

    if (
        event.key === "cart" ||
        event.key === "wishlist" ||
        event.key === null
    ) {

        cart = getStoredProducts("cart");

        wishlist = getStoredProducts("wishlist");


        updateHeaderCounts();

        updateWishlistIcons();


        // Update Open Shopping Panel

        if (shoppingPanel && shoppingPanel.open) {

            if (activePanel === "cart") {

                displayCart();

            } else if (activePanel === "wishlist") {

                displayWishlist();

            } else if (activePanel === "account") {

                displayAccount();

            }

        }

    }

});


// ======================================================
// ================= INITIAL LOAD =======================
// ======================================================

function initializePage() {

    // Create Mobile Dropdown Buttons

    createSubmenuButtons();


    // Display Featured Products

    displayProducts(products);


    // Display Customer Reviews

    displayReviews();

    createReviewDots();


    // Display Blogs

    displayBlogs();


    // Initialize Hero Slider

    if (heroSlider) {

        showHeroSlide(0);

    }


    // Initialize Customer Reviews Carousel

    if (reviewCarousel) {

        showReview(0);

    }


    // Update Shopping Information

    updateHeaderCounts();

    updateWishlistIcons();


    // Update Header

    updateHeader();


    // Update Mobile Menu Background

    updateMobileMenuHeight();

}


// Start Application

initializePage();