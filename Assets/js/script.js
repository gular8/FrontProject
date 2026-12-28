// ================= STICKY HEADER =================

const navbar = document.querySelector(".navbar");

const backToTop = document.getElementById("back-to-top");

function updateHeader() {

    if (navbar.getBoundingClientRect().top <= 0) {

        navbar.classList.add("fixed");

    } else {

        navbar.classList.remove("fixed");
    }

    if (window.scrollY > 350) {

        backToTop.classList.add("active");

    } else {

        backToTop.classList.remove("active");
    }
}

window.addEventListener("scroll", updateHeader);

window.addEventListener("resize", updateHeader);

updateHeader();


// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menu-btn");

const navList = document.querySelector(".nav-list");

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

function closeMenu() {

    navList.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.querySelector("i").className = "fa-solid fa-bars";
}


// ================= DROPDOWN MENU =================

const pagesBtn = document.querySelector(".pages-btn");

pagesBtn.addEventListener("click", function () {

    this.parentElement.classList.toggle("open");
});


// ================= SEARCH BUTTON =================

const searchBtn = document.getElementById("search-btn");

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");

searchBtn.addEventListener("click", function () {

    searchForm.classList.toggle("active");

    if (searchForm.classList.contains("active")) {

        searchInput.focus();
    }
});

document.addEventListener("click", function (event) {

    if (!event.target.closest(".search-wrapper")) {

        searchForm.classList.remove("active");
    }

    if (!event.target.closest(".navbar")) {

        closeMenu();
    }

    if (!event.target.closest(".dropdown")) {

        document.querySelectorAll(".dropdown").forEach(dropdown => {

            dropdown.classList.remove("open");
        });
    }
});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        searchForm.classList.remove("active");

        closeMenu();
    }
});


// ================= LOCAL STORAGE =================

function getStoredProducts(key) {

    try {

        let products = JSON.parse(localStorage.getItem(key));

        if (Array.isArray(products)) {

            return products;
        }

        return [];

    } catch {

        return [];
    }
}

let cart = getStoredProducts("cart");

let wishlist = getStoredProducts("wishlist");

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));
}

function saveWishlist() {

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}


// ================= GET PRODUCT INFORMATION =================

function getProduct(card) {

    let product = {

        id: Number(card.dataset.id),

        name: card.querySelector("h3").textContent.trim(),

        price: Number(
            card.querySelector(".product-price").value
        ),

        image: card.querySelector("img").getAttribute("src")
    };

    return product;
}


// ================= ADD TO CART =================

function addToCart(product, quantity = 1) {

    let existingProduct = cart.find(item => {

        return item.id === product.id;

    });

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


// ================= DELETE FROM CART =================

function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();

    updateHeaderCounts();

    displayCart();
}


// ================= CALCULATE TOTAL PRICE =================

function calculateTotalPrice() {

    let total = 0;

    cart.forEach(product => {

        total += product.price * product.quantity;

    });

    return total;
}


// ================= CALCULATE TOTAL COUNT =================

function calculateTotalCount() {

    let count = 0;

    cart.forEach(product => {

        count += product.quantity;

    });

    return count;
}


// ================= WISHLIST =================

function toggleWishlist(product) {

    let existingProduct = wishlist.find(item => {

        return item.id === product.id;

    });

    if (existingProduct) {

        wishlist = wishlist.filter(item => item.id !== product.id);

    } else {

        wishlist.push(product);
    }

    saveWishlist();

    updateHeaderCounts();

    updateWishlistIcons();
}


// ================= DELETE FROM WISHLIST =================

function removeFromWishlist(id) {

    wishlist = wishlist.filter(product => product.id !== id);

    saveWishlist();

    updateHeaderCounts();

    updateWishlistIcons();

    displayWishlist();
}


// ================= UPDATE HEADER COUNTS =================

function updateHeaderCounts() {

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const wishlistCount = document.getElementById("wishlist-count");

    cartCount.textContent = calculateTotalCount();

    cartTotal.textContent = "$" + calculateTotalPrice().toFixed(2);

    wishlistCount.textContent = wishlist.length || "";
}


// ================= UPDATE WISHLIST ICONS =================

function updateWishlistIcons() {

    const productCards = document.querySelectorAll(".product-card");

    productCards.forEach(card => {

        let id = Number(card.dataset.id);

        let button = card.querySelector(".wishlist-icon");

        let icon = button.querySelector("i");

        let isFavorite = wishlist.some(product => {

            return product.id === id;

        });

        button.setAttribute("aria-pressed", isFavorite);

        if (isFavorite) {

            button.classList.add("active");

            icon.className = "fa-solid fa-heart";

        } else {

            button.classList.remove("active");

            icon.className = "fa-regular fa-heart";
        }
    });
}


// ================= SHOPPING PANEL =================

const shoppingPanel = document.getElementById("shopping-panel");

const panelTitle = document.getElementById("panel-title");

const panelItems = document.getElementById("panel-items");

const panelTotal = document.getElementById("panel-total");

const closePanel = document.getElementById("close-panel");


// ================= CREATE PANEL ITEM =================

function createPanelItem(product, priceText, deleteFunction) {

    const item = document.createElement("div");

    item.className = "panel-item";

    const image = document.createElement("img");

    image.src = product.image;

    image.alt = product.name;

    const info = document.createElement("div");

    info.className = "panel-info";

    const title = document.createElement("h4");

    title.textContent = product.name;

    const price = document.createElement("p");

    price.textContent = priceText;

    const deleteButton = document.createElement("button");

    deleteButton.className = "remove-btn";

    deleteButton.type = "button";

    deleteButton.setAttribute(
        "aria-label",
        "Remove " + product.name
    );

    deleteButton.innerHTML = `
        <i class="fa-solid fa-trash"></i>
    `;

    deleteButton.addEventListener("click", function () {

        deleteFunction(product.id);

    });

    info.append(title, price);

    item.append(image, info, deleteButton);

    return item;
}


// ================= DISPLAY CART =================

function displayCart() {

    panelTitle.textContent = "Shopping Cart";

    panelItems.innerHTML = "";

    panelTotal.innerHTML = "";

    if (cart.length === 0) {

        panelItems.innerHTML = `
            <p class="empty-message">
                Your cart is empty.
            </p>
        `;
    }

    cart.forEach(product => {

        let priceText =
            product.quantity + " x $" + product.price.toFixed(2);

        let item = createPanelItem(
            product,
            priceText,
            removeFromCart
        );

        panelItems.appendChild(item);

    });

    panelTotal.textContent =
        "Total: $" + calculateTotalPrice().toFixed(2);
}


// ================= DISPLAY WISHLIST =================

function displayWishlist() {

    panelTitle.textContent = "My Wishlist";

    panelItems.innerHTML = "";

    panelTotal.innerHTML = "";

    if (wishlist.length === 0) {

        panelItems.innerHTML = `
            <p class="empty-message">
                Your wishlist is empty.
            </p>
        `;
    }

    wishlist.forEach(product => {

        let priceText = "$" + product.price.toFixed(2);

        let item = createPanelItem(
            product,
            priceText,
            removeFromWishlist
        );

        panelItems.appendChild(item);

    });
}


// ================= OPEN SHOPPING PANEL =================

const panelButtons = document.querySelectorAll("[data-open]");

panelButtons.forEach(button => {

    button.addEventListener("click", function () {

        let type = this.dataset.open;

        if (type === "cart") {

            displayCart();

        } else if (type === "wishlist") {

            displayWishlist();

        } else {

            panelTitle.textContent = "My Account";

            panelItems.textContent = "Guest Account";

            panelTotal.textContent = "";
        }

        closeMenu();

        shoppingPanel.showModal();
    });
});


// ================= CLOSE SHOPPING PANEL =================

closePanel.addEventListener("click", function () {

    shoppingPanel.close();

});


// ================= PRODUCT BUTTON EVENTS =================

const productCards = document.querySelectorAll(".product-card");

productCards.forEach(card => {

    const addButton = card.querySelector(".add-cart-btn");

    const wishlistButton = card.querySelector(".wishlist-icon");

    addButton.addEventListener("click", function () {

        let product = getProduct(card);

        addToCart(product);

        addButton.textContent = "Added ✓";

        setTimeout(function () {

            addButton.textContent = "Add to Cart";

        }, 1000);
    });

    wishlistButton.addEventListener("click", function () {

        let product = getProduct(card);

        toggleWishlist(product);

    });
});


// ================= INITIAL LOAD =================

updateHeaderCounts();

updateWishlistIcons();