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
// ================= CUSTOMER REVIEW DATA ==============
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

        let data = localStorage.getItem(key);

        if (data === null) {

            return [];
        }

        let storedProducts = JSON.parse(data);

        if (Array.isArray(storedProducts)) {

            return storedProducts.filter(product => {

                return product &&
                    typeof product.id === "number" &&
                    typeof product.name === "string" &&
                    typeof product.price === "number" &&
                    typeof product.image === "string";

            });
        }

        return [];

    } catch {

        return [];
    }
}


let cart = getStoredProducts("cart");

let wishlist = getStoredProducts("wishlist");


// Check saved quantities

cart.forEach(product => {

    if (!Number.isInteger(product.quantity) ||
        product.quantity < 1) {

        product.quantity = 1;
    }

});


// Save Cart

function saveCart() {

    try {

        localStorage.setItem("cart", JSON.stringify(cart));

    } catch {

        alert("Cart could not be saved.");
    }

}


// Save Wishlist

function saveWishlist() {

    try {

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

    } catch {

        alert("Wishlist could not be saved.");
    }

}


// ======================================================
// ================= COMMON ELEMENTS ====================
// ======================================================

const navbar = document.querySelector(".navbar");

const menuBtn = document.getElementById("menu-btn");

const navList = document.querySelector(".nav-list");

const pagesBtn = document.querySelector(".pages-btn");

const backToTop = document.getElementById("back-to-top");

const searchBtn = document.getElementById("search-btn");

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

const searchMessage = document.getElementById("search-message");

const cartCount = document.getElementById("cart-count");

const wishlistCount = document.getElementById("wishlist-count");

const shoppingPanel = document.getElementById("shopping-panel");

const panelTitle = document.getElementById("panel-title");

const panelItems = document.getElementById("panel-items");

const panelTotal = document.getElementById("panel-total");

const closePanel = document.getElementById("close-panel");


// ======================================================
// ================= HOME ELEMENTS ======================
// ======================================================

const featuredProducts = document.getElementById("featured-products");

const reviewTrack = document.getElementById("review-track");

const reviewDotsContainer = document.getElementById("review-dots");

const blogWrapper = document.getElementById("blog-wrapper");

const heroSlider = document.querySelector(".hero-slider");

const heroSlides = document.querySelectorAll(".hero-slide");

const heroDots = document.querySelectorAll(".hero-dot");

const reviewCarousel = document.querySelector(".review-carousel");

const newsletterForm = document.getElementById("newsletter-form");

const newsletterMessage = document.getElementById("newsletter-message");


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

updateHeader();


// ======================================================
// ================= MOBILE MENU ========================
// ======================================================

function closeMenu() {

    if (!menuBtn || !navList) {

        return;
    }

    navList.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.querySelector("i").className = "fa-solid fa-bars";

}


if (menuBtn && navList) {

    menuBtn.addEventListener("click", function () {

        navList.classList.toggle("open");

        let isOpen = navList.classList.contains("open");

        menuBtn.setAttribute("aria-expanded", isOpen);

        let icon = menuBtn.querySelector("i");

        if (isOpen) {

            icon.className = "fa-solid fa-xmark";

        } else {

            icon.className = "fa-solid fa-bars";
        }

    });

}


// Close mobile menu after clicking a link

if (navList) {

    const navigationLinks = navList.querySelectorAll("a");

    navigationLinks.forEach(link => {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });

}


// Close mobile menu on desktop

window.addEventListener("resize", function () {

    if (window.innerWidth > 767) {

        closeMenu();
    }

});


// ======================================================
// ================= DROPDOWN MENU ======================
// ======================================================

function closeDropdowns() {

    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {

        dropdown.classList.remove("open");

    });

}


if (pagesBtn) {

    pagesBtn.addEventListener("click", function () {

        let parent = this.parentElement;

        let isOpen = parent.classList.contains("open");

        closeDropdowns();

        if (!isOpen) {

            parent.classList.add("open");
        }

    });

}


// ======================================================
// ================= SEARCH BUTTON ======================
// ======================================================

if (searchBtn && searchForm && searchInput) {

    searchBtn.addEventListener("click", function () {

        searchForm.classList.toggle("active");

        closeMenu();

        closeDropdowns();

        if (searchForm.classList.contains("active")) {

            searchInput.focus();
        }

    });

}


// Close menus when clicking outside

document.addEventListener("click", function (event) {

    if (!event.target.closest(".search-wrapper")) {

        if (searchForm) {

            searchForm.classList.remove("active");
        }
    }

    if (!event.target.closest(".navbar")) {

        closeMenu();
    }

    if (!event.target.closest(".dropdown")) {

        closeDropdowns();
    }

});


// Close menus with Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMenu();

        closeDropdowns();

        if (searchForm) {

            searchForm.classList.remove("active");
        }

        if (shoppingPanel && shoppingPanel.open) {

            shoppingPanel.close();
        }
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

        let isFavorite = wishlist.some(item => {

            return item.id === product.id;

        });

        let heartClass = isFavorite
            ? "fa-solid fa-heart"
            : "fa-regular fa-heart";

        let activeClass = isFavorite ? "active" : "";

        let newLabel = product.isNew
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

    let searchValue = value.trim().toLowerCase();

    let filteredProducts = products.filter(product => {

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


if (searchForm && featuredProducts) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        searchHomeProducts(searchInput.value);

        searchForm.classList.remove("active");

        document.getElementById("products").scrollIntoView({

            behavior: "smooth"

        });

    });


    // Restore all products when input is empty

    searchInput.addEventListener("input", function () {

        if (this.value.trim() === "") {

            searchHomeProducts("");
        }

    });

}


// ======================================================
// ================= HERO SLIDER ========================
// ======================================================

let currentHeroSlide = 0;


function showHeroSlide(index) {

    if (heroSlides.length === 0) {

        return;
    }


    // Go to first slide

    if (index >= heroSlides.length) {

        index = 0;
    }


    // Go to last slide

    if (index < 0) {

        index = heroSlides.length - 1;
    }


    // Remove active class from slides

    heroSlides.forEach(slide => {

        slide.classList.remove("active");

        slide.setAttribute("aria-hidden", "true");

        slide.inert = true;

    });


    // Remove active class from dots

    heroDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");

    });


    // Activate selected slide

    heroSlides[index].classList.add("active");

    heroSlides[index].setAttribute("aria-hidden", "false");

    heroSlides[index].inert = false;


    // Activate selected dot

    if (heroDots[index]) {

        heroDots[index].classList.add("active");

        heroDots[index].setAttribute("aria-pressed", "true");
    }


    currentHeroSlide = index;

}


// ================= NEXT HERO SLIDE =================

function nextHeroSlide() {

    showHeroSlide(currentHeroSlide + 1);

}


// ================= PREVIOUS HERO SLIDE =============

function previousHeroSlide() {

    showHeroSlide(currentHeroSlide - 1);

}


// ================= HERO DOT EVENTS =================

heroDots.forEach((dot, index) => {

    dot.addEventListener("click", function () {

        showHeroSlide(index);

    });

});


// ================= HERO KEYBOARD EVENTS ============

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


// Optional automatic slider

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

        let dot = document.createElement("button");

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

let currentReview = 0;


function showReview(index) {

    if (!reviewTrack || reviews.length === 0) {

        return;
    }

    const reviewSlides = document.querySelectorAll(".review-slide");

    const reviewDots = document.querySelectorAll(".review-dot");


    // Go to first review

    if (index >= reviewSlides.length) {

        index = 0;
    }


    // Go to last review

    if (index < 0) {

        index = reviewSlides.length - 1;
    }


    // Move carousel

    reviewTrack.style.transform =
        `translateX(-${index * 100}%)`;


    // Remove active class from all dots

    reviewDots.forEach(dot => {

        dot.classList.remove("active");

        dot.setAttribute("aria-pressed", "false");

    });


    // Activate selected dot

    if (reviewDots[index]) {

        reviewDots[index].classList.add("active");

        reviewDots[index].setAttribute("aria-pressed", "true");
    }


    // Update visible review

    reviewSlides.forEach((slide, slideIndex) => {

        slide.setAttribute(
            "aria-hidden",
            slideIndex !== index
        );

    });


    currentReview = index;

}


// ================= NEXT REVIEW =====================

function nextReview() {

    showReview(currentReview + 1);

}


// ================= PREVIOUS REVIEW =================

function previousReview() {

    showReview(currentReview - 1);

}


// ================= REVIEW KEYBOARD EVENTS ==========

if (reviewCarousel) {

    reviewCarousel.addEventListener("keydown", function (event) {

        if (event.key === "ArrowRight") {

            event.preventDefault();

            nextReview();
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            previousReview();
        }

    });

}


// Optional automatic review carousel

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


    // Mouse or finger pressed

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


    // Mouse or finger released

    element.addEventListener("pointerup", function (event) {

        if (startX === null ||
            activePointer !== event.pointerId) {

            return;
        }

        let endX = event.clientX;

        let endY = event.clientY;

        let differenceX = endX - startX;

        let differenceY = endY - startY;


        // Check horizontal movement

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


    // Cancel swipe

    element.addEventListener("pointercancel", function () {

        startX = null;

        startY = null;

        activePointer = null;

    });

}


// ================= ENABLE HERO SWIPE ===============

enableSwipe(
    heroSlider,
    nextHeroSlide,
    previousHeroSlide
);


// ================= ENABLE REVIEW SWIPE =============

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


    // Read More and Read Less

    const blogDetails = blogWrapper.querySelectorAll("details");

    blogDetails.forEach(detail => {

        detail.addEventListener("toggle", function () {

            let summary = this.querySelector("summary");

            if (this.open) {

                summary.textContent = "Read Less";

            } else {

                summary.textContent = "Read More";
            }

        });

    });

}


// ======================================================
// ================= ADD TO CART ========================
// ======================================================

function addToCart(product, quantity = 1) {

    if (!product || !Number.isInteger(quantity) || quantity < 1) {

        return;
    }

    let existingProduct = cart.find(item => {

        return item.id === product.id;

    });


    // Product already exists

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        // Add new product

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

function removeFromCart(id) {

    cart = cart.filter(product => {

        return product.id !== id;

    });

    saveCart();

    updateHeaderCounts();

    displayCart();

}


// ======================================================
// ================= INCREASE QUANTITY ==================
// ======================================================

function increaseQuantity(id) {

    let product = cart.find(item => {

        return item.id === id;

    });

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

function decreaseQuantity(id) {

    let product = cart.find(item => {

        return item.id === id;

    });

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

    let existingProduct = wishlist.find(item => {

        return item.id === product.id;

    });


    // Remove existing favorite

    if (existingProduct) {

        wishlist = wishlist.filter(item => {

            return item.id !== product.id;

        });

    } else {

        // Add new favorite

        wishlist.push(product);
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

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(card => {

        let productId = Number(card.dataset.id);

        let wishlistButton = card.querySelector(".wishlist-icon");

        if (!wishlistButton) {

            return;
        }

        let icon = wishlistButton.querySelector("i");

        let isFavorite = wishlist.some(product => {

            return product.id === productId;

        });

        wishlistButton.setAttribute("aria-pressed", isFavorite);

        if (isFavorite) {

            wishlistButton.classList.add("active");

            icon.className = "fa-solid fa-heart";

        } else {

            wishlistButton.classList.remove("active");

            icon.className = "fa-regular fa-heart";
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

        const quantityWrapper = document.createElement("div");

        quantityWrapper.className = "quantity-wrapper";


        // Decrease Button

        const decreaseBtn = document.createElement("button");

        decreaseBtn.type = "button";

        decreaseBtn.className = "quantity-btn";

        decreaseBtn.textContent = "-";

        decreaseBtn.setAttribute(
            "aria-label",
            "Decrease quantity"
        );

        decreaseBtn.disabled = product.quantity === 1;

        decreaseBtn.addEventListener("click", function () {

            decreaseQuantity(product.id);

        });


        // Quantity Value

        const quantity = document.createElement("span");

        quantity.className = "quantity-value";

        quantity.textContent = product.quantity;


        // Increase Button

        const increaseBtn = document.createElement("button");

        increaseBtn.type = "button";

        increaseBtn.className = "quantity-btn";

        increaseBtn.textContent = "+";

        increaseBtn.setAttribute(
            "aria-label",
            "Increase quantity"
        );

        increaseBtn.addEventListener("click", function () {

            increaseQuantity(product.id);

        });


        quantityWrapper.append(
            decreaseBtn,
            quantity,
            increaseBtn
        );

        info.appendChild(quantityWrapper);
    }


    // Add to Cart from Wishlist

    if (type === "wishlist") {

        const addButton = document.createElement("button");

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

            removeFromCart(product.id);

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

        let item = createPanelItem(product, "cart");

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

        let item = createPanelItem(product, "wishlist");

        panelItems.appendChild(item);

    });

}


// ======================================================
// ================= PRODUCT BUTTON EVENTS ==============
// ======================================================

document.addEventListener("click", function (event) {

    const addButton = event.target.closest(".add-cart-btn");

    const wishlistButton = event.target.closest(".wishlist-icon");


    if (!addButton && !wishlistButton) {

        return;
    }


    const productCard = event.target.closest(".product-card");


    if (!productCard) {

        return;
    }


    let productId = Number(productCard.dataset.id);

    let product = getProductById(productId);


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


    // Add or Remove Wishlist

    if (wishlistButton) {

        toggleWishlist(product);
    }

});


// ======================================================
// ================= OPEN SHOPPING PANEL ================
// ======================================================

const panelButtons = document.querySelectorAll("[data-open]");

panelButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (!shoppingPanel) {

            return;
        }

        let type = this.dataset.open;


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


        closeMenu();

        closeDropdowns();

        if (searchForm) {

            searchForm.classList.remove("active");
        }

        shoppingPanel.showModal();

    });

});


// ======================================================
// ================= CLOSE SHOPPING PANEL ===============
// ======================================================

if (closePanel && shoppingPanel) {

    closePanel.addEventListener("click", function () {

        shoppingPanel.close();

    });


    // Close when clicking outside the panel

    shoppingPanel.addEventListener("click", function (event) {

        let panelPosition = shoppingPanel.getBoundingClientRect();

        let isOutside =

            event.clientX < panelPosition.left ||

            event.clientX > panelPosition.right ||

            event.clientY < panelPosition.top ||

            event.clientY > panelPosition.bottom;


        if (isOutside) {

            shoppingPanel.close();
        }

    });

}


// ======================================================
// ================= NEWSLETTER =========================
// ======================================================

if (newsletterForm && newsletterMessage) {

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = document.getElementById("newsletter-email");

        let email = emailInput.value.trim().toLowerCase();


        if (email === "") {

            newsletterMessage.textContent =
                "Please enter your email address.";

            return;
        }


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

    if (event.key === "cart" ||
        event.key === "wishlist" ||
        event.key === null) {

        cart = getStoredProducts("cart");

        wishlist = getStoredProducts("wishlist");

        updateHeaderCounts();

        updateWishlistIcons();


        if (shoppingPanel && shoppingPanel.open) {

            if (panelTitle.textContent === "Shopping Cart") {

                displayCart();

            } else if (panelTitle.textContent === "My Wishlist") {

                displayWishlist();
            }
        }
    }

});


// ======================================================
// ================= INITIAL LOAD =======================
// ======================================================

function initializePage() {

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

}


initializePage();