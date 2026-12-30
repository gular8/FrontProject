// ======================================================
// ================= PRODUCT DATA =======================
// ======================================================

// All products open Holiday Candle

const detailProduct = {

    ...products.find(product => product.id === 1),

    price: 120

};


// Product Images

const detailImages = [

    {
        id: 1,
        image: "./Assets/images/detailCandleBej.jpg",
        alt: "Beige Holiday Candle"
    },

    {
        id: 2,
        image: "./Assets/images/detailRedCandle.jpg",
        alt: "Red Holiday Candle"
    },

    {
        id: 3,
        image: "./Assets/images/detailCandleRed.jpg",
        alt: "Two Christmas Candles"
    },

    {
        id: 4,
        image: "./Assets/images/detailZebraCandle.jpg",
        alt: "Striped Christmas Candle"
    }

];


// Product Colors

const productColors = [

    {
        id: 1,
        name: "Mint",
        color: "#51bd99"
    },

    {
        id: 2,
        name: "Green",
        color: "#83a931"
    },

    {
        id: 3,
        name: "Red",
        color: "#c8001e"
    },

    {
        id: 4,
        name: "Dark Gray",
        color: "#414141"
    }

];


// Product Description

const detailDescription =
    "Bring warmth and festive charm into your home with our beautiful Holiday Candle. Its decorative design makes it a perfect addition to your Christmas collection and a thoughtful gift for your loved ones.";


// More Information

const moreInformation =
    "Our Holiday Candle collection is designed to create a warm and welcoming atmosphere during the Christmas season. Each decorative candle combines traditional holiday colors with elegant seasonal details. It can be used as a centerpiece for your dining table, as part of your festive decorations or as a thoughtful Christmas gift. Choose your favorite color and make your holiday celebration even more special.";


// Data Sheet

const productSpecifications = [

    {
        title: "Compositions",
        value: "Decorative Wax"
    },

    {
        title: "Styles",
        value: "Christmas"
    },

    {
        title: "Properties",
        value: "Decorative Candle"
    }

];


// ======================================================
// ================= PRODUCT ELEMENTS ===================
// ======================================================

const detailProductName =
    document.getElementById("detail-product-name");

const detailProductPrice =
    document.getElementById("detail-product-price");

const productDescription =
    document.getElementById("product-description");

const moreInfoDescription =
    document.getElementById("more-info-description");

const dataSheetBody =
    document.getElementById("data-sheet-body");

const productActionMessage =
    document.getElementById("product-action-message");


// ======================================================
// ================= GALLERY ELEMENTS ===================
// ======================================================

const thumbnailSlider =
    document.getElementById("thumbnail-slider");

const thumbnailTrack =
    document.getElementById("thumbnail-track");

const mainProductImage =
    document.getElementById("main-product-image");

const mainImageTrack =
    document.getElementById("main-image-track");

const previousThumb =
    document.getElementById("previous-thumb");

const nextThumb =
    document.getElementById("next-thumb");


// ======================================================
// ================= COLOR ELEMENTS =====================
// ======================================================

const colorWrapper =
    document.getElementById("color-wrapper");


// ======================================================
// ================= QUANTITY ELEMENTS ==================
// ======================================================

const detailQuantity =
    document.getElementById("detail-quantity");

const decreaseDetail =
    document.getElementById("decrease-detail");

const increaseDetail =
    document.getElementById("increase-detail");

const detailCartBtn =
    document.getElementById("detail-cart-btn");

const detailWishlistBtn =
    document.getElementById("detail-wishlist-btn");


// ======================================================
// ================= TAB ELEMENTS =======================
// ======================================================

const tabButtons =
    document.querySelectorAll(".tab-btn");

const tabContents =
    document.querySelectorAll(".tab-content");


// ======================================================
// ================= REVIEW ELEMENTS ====================
// ======================================================

const writeReviewBtn =
    document.getElementById("write-review-btn");

const productReviewForm =
    document.getElementById("product-review-form");

const productReviewList =
    document.getElementById("product-review-list");

const reviewName =
    document.getElementById("review-name");

const reviewRating =
    document.getElementById("review-rating");

const reviewMessage =
    document.getElementById("review-message");

const reviewResult =
    document.getElementById("review-result");


// ======================================================
// ================= VARIABLES ==========================
// ======================================================

let currentImageIndex = 0;

let selectedColor = null;

let isSliding = false;

let lastScrollTime = 0;

let suppressThumbnailClick = false;

let actionMessageTimer;

let cartButtonTimer;

let sliderTimer;

let thumbnailStartY = null;

let thumbnailStartX = null;

let mainImageStartX = null;

let mainImageStartY = null;

const minimumQuantity = 1;

const maximumQuantity = 99;

const sliderDuration = 400;

const reviewStorageKey =
    "productReviews-" + detailProduct.id;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// ======================================================
// ================= DISPLAY PRODUCT ====================
// ======================================================

function displayProductDetails() {

    detailProductName.textContent = detailProduct.name;

    detailProductPrice.textContent =
        "$" + Number(detailProduct.price).toFixed(2);

    productDescription.textContent =
        detailDescription;

    moreInfoDescription.textContent =
        moreInformation;

    document.title =
        detailProduct.name + " - Christ Christmas Gift Shop";

}


// ======================================================
// ================= NORMALIZE IMAGE INDEX ==============
// ======================================================

function getImageIndex(index) {

    const totalImages = detailImages.length;

    return (
        (index % totalImages) + totalImages
    ) % totalImages;

}


// ======================================================
// ================= PRELOAD IMAGES =====================
// ======================================================

function preloadProductImages() {

    detailImages.forEach(item => {

        const image = new Image();

        image.src = item.image;

    });

}


// ======================================================
// ================= DISPLAY MAIN IMAGES =================
// ======================================================

function displayMainImages() {

    mainImageTrack.innerHTML = "";


    // Clone Last And First Images

    const sliderImages = [

        detailImages[detailImages.length - 1],

        ...detailImages,

        detailImages[0]

    ];


    sliderImages.forEach((item, index) => {

        const slide = document.createElement("div");

        slide.className = "main-image-slide";


        const image = document.createElement("img");

        image.src = item.image;

        image.alt = item.alt;

        image.draggable = false;


        // Hide Cloned Images From Screen Readers

        if (
            index === 0 ||
            index === sliderImages.length - 1
        ) {

            slide.setAttribute("aria-hidden", "true");

        }


        slide.appendChild(image);

        mainImageTrack.appendChild(slide);

    });


    mainImageTrack.style.transition = "none";

    mainImageTrack.style.transform =
        "translateX(-100%)";

}


// ======================================================
// ================= CREATE THUMBNAIL ===================
// ======================================================

function createThumbnail(imageIndex) {

    const item = detailImages[imageIndex];

    const thumbnail = document.createElement("button");

    thumbnail.type = "button";

    thumbnail.className = "thumbnail-item";

    thumbnail.dataset.index = imageIndex;

    thumbnail.setAttribute("aria-label", item.alt);


    const image = document.createElement("img");

    image.src = item.image;

    image.alt = item.alt;

    image.draggable = false;


    thumbnail.appendChild(image);

    return thumbnail;

}


// ======================================================
// ================= THUMBNAIL DISTANCE =================
// ======================================================

function getThumbnailDistance() {

    const firstThumbnail =
        thumbnailTrack.querySelector(".thumbnail-item");

    if (!firstThumbnail) {

        return 0;

    }


    const thumbnailHeight =
        firstThumbnail.getBoundingClientRect().height;


    const trackStyle =
        window.getComputedStyle(thumbnailTrack);


    const gap = parseFloat(trackStyle.rowGap) || 0;


    return thumbnailHeight + gap;

}


// ======================================================
// ================= DISPLAY THUMBNAILS =================
// ======================================================

function displayThumbnails() {

    thumbnailTrack.innerHTML = "";


    // Create Five Images
    // Three Visible Images
    // Two Hidden Images For Infinite Movement

    for (let i = -2; i <= 2; i++) {

        const imageIndex = getImageIndex(
            currentImageIndex + i
        );

        const thumbnail = createThumbnail(imageIndex);

        thumbnailTrack.appendChild(thumbnail);

    }


    resetThumbnailPosition();

    updateActiveThumbnail();

}


// ======================================================
// ================= RESET THUMBNAIL POSITION ===========
// ======================================================

function resetThumbnailPosition() {

    const distance = getThumbnailDistance();

    thumbnailTrack.style.transition = "none";

    thumbnailTrack.style.transform =
        `translateY(-${distance}px)`;

}


// ======================================================
// ================= ACTIVE THUMBNAIL ===================
// ======================================================

function updateActiveThumbnail() {

    const thumbnails = thumbnailTrack.querySelectorAll(
        ".thumbnail-item"
    );


    thumbnails.forEach((thumbnail, index) => {

        thumbnail.classList.remove("active");

        thumbnail.removeAttribute("aria-current");


        // Hide Additional Images

        if (index === 0 || index === 4) {

            thumbnail.tabIndex = -1;

            thumbnail.setAttribute(
                "aria-hidden",
                "true"
            );

        } else {

            thumbnail.tabIndex = 0;

            thumbnail.removeAttribute("aria-hidden");

        }


        // Middle Image Is Active

        if (index === 2) {

            thumbnail.classList.add("active");

            thumbnail.setAttribute(
                "aria-current",
                "true"
            );

        }

    });

}


// ======================================================
// ================= UPDATE MAIN IMAGE ==================
// ======================================================

function updateMainImage(direction = 0) {

    const totalImages = detailImages.length;

    let position = currentImageIndex + 1;


    // Last Image To First Image

    if (
        currentImageIndex === 0 &&
        direction === 1
    ) {

        position = totalImages + 1;

    }


    // First Image To Last Image

    if (
        currentImageIndex === totalImages - 1 &&
        direction === -1
    ) {

        position = 0;

    }


    // Enable Or Disable Animation

    if (direction === 0 || reducedMotion.matches) {

        mainImageTrack.style.transition = "none";

    } else {

        mainImageTrack.style.transition =
            `transform ${sliderDuration}ms ease-in-out`;

    }


    mainImageTrack.style.transform =
        `translateX(-${position * 100}%)`;

}


// ======================================================
// ================= RESET MAIN IMAGE ===================
// ======================================================

function resetMainImagePosition() {

    mainImageTrack.style.transition = "none";

    mainImageTrack.style.transform =
        `translateX(-${(currentImageIndex + 1) * 100}%)`;

}


// ======================================================
// ================= INFINITE CAROUSEL ==================
// ======================================================

function moveThumbnailSlider(direction) {

    if (isSliding || detailImages.length < 2) {

        return;

    }


    isSliding = true;


    const distance = getThumbnailDistance();

    const duration = reducedMotion.matches
        ? 0
        : sliderDuration;


    // Update Current Image Index

    currentImageIndex = getImageIndex(
        currentImageIndex + direction
    );


    // Prepare Starting Position

    thumbnailTrack.style.transition = "none";

    thumbnailTrack.style.transform =
        `translateY(-${distance}px)`;


    // Apply Starting Position Before Animation

    thumbnailTrack.getBoundingClientRect();

    mainImageTrack.getBoundingClientRect();


    // Start Vertical Animation

    thumbnailTrack.style.transition =
        `transform ${duration}ms ease-in-out`;


    if (direction === 1) {

        thumbnailTrack.style.transform =
            `translateY(-${distance * 2}px)`;

    } else {

        thumbnailTrack.style.transform =
            "translateY(0px)";

    }


    // Synchronize Main Image

    updateMainImage(direction);


    // Update Active Image During Animation

    const thumbnails =
        thumbnailTrack.querySelectorAll(".thumbnail-item");


    thumbnails.forEach(thumbnail => {

        thumbnail.classList.remove("active");

    });


    const activePosition = direction === 1 ? 3 : 1;

    thumbnails[activePosition].classList.add("active");


    // Complete Animation

    function finishSlide() {

        if (!isSliding) {

            return;

        }


        clearTimeout(sliderTimer);

        thumbnailTrack.removeEventListener(
            "transitionend",
            handleTransitionEnd
        );


        thumbnailTrack.style.transition = "none";


        // Move First Item To The End

        if (direction === 1) {

            const firstItem =
                thumbnailTrack.firstElementChild;

            firstItem.remove();


            const nextIndex = getImageIndex(
                currentImageIndex + 2
            );

            const newThumbnail =
                createThumbnail(nextIndex);


            thumbnailTrack.appendChild(newThumbnail);

        } else {

            // Move Last Item To The Beginning

            const lastItem =
                thumbnailTrack.lastElementChild;

            lastItem.remove();


            const previousIndex = getImageIndex(
                currentImageIndex - 2
            );

            const newThumbnail =
                createThumbnail(previousIndex);


            thumbnailTrack.prepend(newThumbnail);

        }


        // Reset Positions Without Visible Animation

        resetThumbnailPosition();

        resetMainImagePosition();

        updateActiveThumbnail();


        isSliding = false;

    }


    function handleTransitionEnd(event) {

        if (
            event.target === thumbnailTrack &&
            event.propertyName === "transform"
        ) {

            finishSlide();

        }

    }


    if (duration === 0) {

        finishSlide();

        return;

    }


    thumbnailTrack.addEventListener(
        "transitionend",
        handleTransitionEnd
    );


    // Fallback If Transition Event Does Not Fire

    sliderTimer = setTimeout(
        finishSlide,
        duration + 80
    );

}


// ======================================================
// ================= NEXT PRODUCT IMAGE =================
// ======================================================

function nextProductImage() {

    moveThumbnailSlider(1);

}


// ======================================================
// ================= PREVIOUS PRODUCT IMAGE =============
// ======================================================

function previousProductImage() {

    moveThumbnailSlider(-1);

}


// ======================================================
// ================= ARROW BUTTON EVENTS ================
// ======================================================

nextThumb.addEventListener("click", function () {

    nextProductImage();

});


previousThumb.addEventListener("click", function () {

    previousProductImage();

});


// ======================================================
// ================= THUMBNAIL CLICK ====================
// ======================================================

thumbnailTrack.addEventListener("click", function (event) {

    if (isSliding || suppressThumbnailClick) {

        return;

    }


    const thumbnail = event.target.closest(
        ".thumbnail-item"
    );


    if (!thumbnail) {

        return;

    }


    const thumbnails = Array.from(
        thumbnailTrack.children
    );


    const position = thumbnails.indexOf(thumbnail);


    if (position === 1) {

        previousProductImage();

    } else if (position === 3) {

        nextProductImage();

    }

});


// ======================================================
// ================= MOUSE WHEEL SLIDER =================
// ======================================================

thumbnailSlider.addEventListener("wheel", function (event) {

    if (event.ctrlKey || event.deltaY === 0) {

        return;

    }


    event.preventDefault();


    const currentTime = Date.now();


    // Prevent Very Fast Scrolling

    if (
        isSliding ||
        currentTime - lastScrollTime < sliderDuration
    ) {

        return;

    }


    lastScrollTime = currentTime;


    if (event.deltaY > 0) {

        nextProductImage();

    } else {

        previousProductImage();

    }

}, { passive: false });


// ======================================================
// ================= VERTICAL SWIPE =====================
// ======================================================

thumbnailSlider.addEventListener(
    "pointerdown",
    function (event) {

        if (
            !event.isPrimary ||
            event.button !== 0 ||
            isSliding
        ) {

            return;

        }


        if (event.target.closest(".thumbnail-arrow")) {

            return;

        }


        thumbnailStartY = event.clientY;

        thumbnailStartX = event.clientX;

        suppressThumbnailClick = false;

    }
);


thumbnailSlider.addEventListener(
    "pointermove",
    function (event) {

        if (
            thumbnailStartY === null ||
            !event.isPrimary
        ) {

            return;

        }


        const movedDistance =
            event.clientY - thumbnailStartY;


        if (Math.abs(movedDistance) > 10) {

            suppressThumbnailClick = true;


            if (
                !thumbnailSlider.hasPointerCapture(
                    event.pointerId
                )
            ) {

                thumbnailSlider.setPointerCapture(
                    event.pointerId
                );

            }

        }

    }
);


thumbnailSlider.addEventListener(
    "pointerup",
    function (event) {

        if (
            thumbnailStartY === null ||
            !event.isPrimary
        ) {

            return;

        }


        const differenceY =
            event.clientY - thumbnailStartY;

        const differenceX =
            event.clientX - thumbnailStartX;


        if (Math.abs(differenceY) > Math.abs(differenceX)) {

            if (differenceY < -30) {

                nextProductImage();

            } else if (differenceY > 30) {

                previousProductImage();

            }

        }


        thumbnailStartY = null;

        thumbnailStartX = null;


        setTimeout(function () {

            suppressThumbnailClick = false;

        }, 0);

    }
);


thumbnailSlider.addEventListener(
    "pointercancel",
    function () {

        thumbnailStartY = null;

        thumbnailStartX = null;

        suppressThumbnailClick = false;

    }
);


// ======================================================
// ================= MAIN IMAGE SWIPE ===================
// ======================================================

mainProductImage.addEventListener(
    "pointerdown",
    function (event) {

        if (
            !event.isPrimary ||
            event.button !== 0 ||
            isSliding
        ) {

            return;

        }


        mainImageStartX = event.clientX;

        mainImageStartY = event.clientY;


        mainProductImage.setPointerCapture(
            event.pointerId
        );

    }
);


mainProductImage.addEventListener(
    "pointerup",
    function (event) {

        if (
            mainImageStartX === null ||
            !event.isPrimary
        ) {

            return;

        }


        const differenceX =
            event.clientX - mainImageStartX;

        const differenceY =
            event.clientY - mainImageStartY;


        if (Math.abs(differenceX) > Math.abs(differenceY)) {

            if (differenceX < -35) {

                nextProductImage();

            } else if (differenceX > 35) {

                previousProductImage();

            }

        }


        mainImageStartX = null;

        mainImageStartY = null;

    }
);


mainProductImage.addEventListener(
    "pointercancel",
    function () {

        mainImageStartX = null;

        mainImageStartY = null;

    }
);


// ======================================================
// ================= GALLERY KEYBOARD EVENTS ============
// ======================================================

function handleGalleryKeyboard(event) {

    if (
        event.key === "ArrowDown" ||
        event.key === "ArrowRight"
    ) {

        event.preventDefault();

        nextProductImage();

    }


    if (
        event.key === "ArrowUp" ||
        event.key === "ArrowLeft"
    ) {

        event.preventDefault();

        previousProductImage();

    }

}


thumbnailSlider.addEventListener(
    "keydown",
    handleGalleryKeyboard
);


mainProductImage.addEventListener(
    "keydown",
    handleGalleryKeyboard
);


mainProductImage.tabIndex = 0;


// ======================================================
// ================= RESPONSIVE SLIDER ==================
// ======================================================

window.addEventListener("resize", function () {

    if (isSliding) {

        return;

    }


    resetThumbnailPosition();

    resetMainImagePosition();

});


// ======================================================
// ================= DISPLAY COLORS =====================
// ======================================================

function displayProductColors() {

    colorWrapper.innerHTML = "";


    productColors.forEach(color => {

        const colorBox = document.createElement("div");

        colorBox.className = "color-box";


        // Create Radio Input

        const input = document.createElement("input");

        input.type = "radio";

        input.name = "product-color";

        input.id = "color-" + color.id;

        input.value = color.name;

        input.setAttribute("aria-label", color.name);


        // Create Color Label

        const label = document.createElement("label");

        label.htmlFor = input.id;

        label.title = color.name;

        label.style.setProperty(
            "--selected-color",
            color.color
        );


        // Select Color

        input.addEventListener("change", function () {

            selectedColor = color;

        });


        colorBox.append(input, label);

        colorWrapper.appendChild(colorBox);

    });

}


// ======================================================
// ================= QUANTITY COUNTER ===================
// ======================================================

function updateDetailQuantity(value) {

    let quantity = Number(value);


    if (
        !Number.isInteger(quantity) ||
        quantity < minimumQuantity
    ) {

        quantity = minimumQuantity;

    }


    if (quantity > maximumQuantity) {

        quantity = maximumQuantity;

    }


    detailQuantity.value = quantity;


    decreaseDetail.disabled =
        quantity === minimumQuantity;


    increaseDetail.disabled =
        quantity === maximumQuantity;

}


// ================= INCREASE QUANTITY =================

increaseDetail.addEventListener("click", function () {

    const quantity = Number(detailQuantity.value);

    updateDetailQuantity(quantity + 1);

});


// ================= DECREASE QUANTITY =================

decreaseDetail.addEventListener("click", function () {

    const quantity = Number(detailQuantity.value);

    updateDetailQuantity(quantity - 1);

});


// ================= MANUAL QUANTITY INPUT =============

detailQuantity.addEventListener("change", function () {

    updateDetailQuantity(this.value);

});


detailQuantity.addEventListener("blur", function () {

    updateDetailQuantity(this.value);

});


// ======================================================
// ================= PRODUCT ACTION MESSAGE =============
// ======================================================

function showProductMessage(message) {

    clearTimeout(actionMessageTimer);

    productActionMessage.textContent = message;


    actionMessageTimer = setTimeout(function () {

        productActionMessage.textContent = "";

    }, 2500);

}


// ======================================================
// ================= ADD TO CART ========================
// ======================================================

detailCartBtn.addEventListener("click", function () {

    updateDetailQuantity(detailQuantity.value);


    const quantity = Number(detailQuantity.value);


    // Create Selected Product

    const selectedProduct = {

        ...detailProduct,

        image: detailImages[currentImageIndex].image

    };


    // Save Selected Color As A Separate Variant

    if (selectedColor) {

        selectedProduct.productId = detailProduct.id;


        selectedProduct.id =
            detailProduct.id * 1000 + selectedColor.id;


        selectedProduct.color = selectedColor.name;


        selectedProduct.name =
            detailProduct.name + " - " + selectedColor.name;

    }


    // Use Shared Cart Function From script.js

    addToCart(selectedProduct, quantity);


    // Button Feedback

    detailCartBtn.textContent = "Added ✓";


    showProductMessage(

        `${quantity} product(s) added to your cart.`

    );


    clearTimeout(cartButtonTimer);


    cartButtonTimer = setTimeout(function () {

        detailCartBtn.textContent = "Add to Cart";

    }, 1200);


    // Reset Quantity

    updateDetailQuantity(1);

});


// ======================================================
// ================= DETAIL WISHLIST ====================
// ======================================================

function updateDetailWishlist() {

    const isFavorite = wishlist.some(product => {

        return product.id === detailProduct.id;

    });


    const icon = detailWishlistBtn.querySelector("i");


    if (isFavorite) {

        detailWishlistBtn.classList.add("active");


        detailWishlistBtn.setAttribute(
            "aria-pressed",
            "true"
        );


        icon.className = "fa-solid fa-heart";

    } else {

        detailWishlistBtn.classList.remove("active");


        detailWishlistBtn.setAttribute(
            "aria-pressed",
            "false"
        );


        icon.className = "fa-regular fa-heart";

    }

}


detailWishlistBtn.addEventListener("click", function () {

    toggleWishlist(detailProduct);

    updateDetailWishlist();


    const isFavorite = wishlist.some(product => {

        return product.id === detailProduct.id;

    });


    if (isFavorite) {

        showProductMessage(
            "Product added to wishlist."
        );

    } else {

        showProductMessage(
            "Product removed from wishlist."
        );

    }

});


// Update Wishlist After Closing Shopping Panel

if (
    typeof shoppingPanel !== "undefined" &&
    shoppingPanel
) {

    shoppingPanel.addEventListener("close", function () {

        updateDetailWishlist();

    });

}


// Update Wishlist Across Browser Tabs

window.addEventListener("storage", function () {

    updateDetailWishlist();

});


// ======================================================
// ================= DISPLAY DATA SHEET =================
// ======================================================

function displayDataSheet() {

    dataSheetBody.innerHTML = "";


    productSpecifications.forEach(item => {

        dataSheetBody.innerHTML += `

            <tr>

                <th scope="row">

                    ${item.title}

                </th>

                <td>

                    ${item.value}

                </td>

            </tr>

        `;

    });

}


// ======================================================
// ================= PRODUCT TABS =======================
// ======================================================

function openProductTab(tabId) {

    const selectedButton = document.querySelector(
        '[data-tab="' + tabId + '"]'
    );


    const selectedContent =
        document.getElementById(tabId);


    if (!selectedButton || !selectedContent) {

        return;

    }


    // Remove Active Buttons

    tabButtons.forEach(button => {

        button.classList.remove("active");

        button.setAttribute("aria-selected", "false");

        button.tabIndex = -1;

    });


    // Hide All Tab Contents

    tabContents.forEach(content => {

        content.classList.remove("active");

        content.hidden = true;

    });


    // Show Selected Button

    selectedButton.classList.add("active");

    selectedButton.setAttribute(
        "aria-selected",
        "true"
    );

    selectedButton.tabIndex = 0;


    // Show Selected Content

    selectedContent.hidden = false;

    selectedContent.classList.add("active");

}


// ================= TAB CLICK EVENTS ===================

tabButtons.forEach((button, index) => {

    button.addEventListener("click", function () {

        const tabId = this.dataset.tab;

        openProductTab(tabId);

    });


    // Tab Keyboard Navigation

    button.addEventListener("keydown", function (event) {

        let newIndex = index;


        if (event.key === "ArrowRight") {

            newIndex = (index + 1) % tabButtons.length;

        } else if (event.key === "ArrowLeft") {

            newIndex =
                (index - 1 + tabButtons.length) %
                tabButtons.length;

        } else {

            return;

        }


        event.preventDefault();

        tabButtons[newIndex].focus();

        openProductTab(
            tabButtons[newIndex].dataset.tab
        );

    });

});


// ======================================================
// ================= GET SAVED REVIEWS ==================
// ======================================================

function getProductReviews() {

    try {

        const savedReviews = JSON.parse(
            localStorage.getItem(reviewStorageKey)
        );


        if (Array.isArray(savedReviews)) {

            return savedReviews.filter(review => {

                return review &&
                    typeof review.name === "string" &&
                    typeof review.message === "string" &&
                    Number.isInteger(review.rating) &&
                    review.rating >= 1 &&
                    review.rating <= 5;

            });

        }


        return [];

    } catch {

        return [];

    }

}


let customerProductReviews = getProductReviews();


// ======================================================
// ================= DISPLAY PRODUCT REVIEWS ============
// ======================================================

function displayProductReviews() {

    productReviewList.innerHTML = "";


    // Empty Review List

    if (customerProductReviews.length === 0) {

        writeReviewBtn.textContent =
            "Be the first to write your review!";

        return;

    }


    writeReviewBtn.textContent = "Write your review";


    customerProductReviews.forEach(review => {

        const reviewCard =
            document.createElement("article");

        reviewCard.className = "detail-review-card";


        // Customer Name

        const name = document.createElement("h4");

        name.textContent = review.name;


        // Rating

        const stars = document.createElement("div");

        stars.className = "detail-review-stars";


        for (let i = 1; i <= 5; i++) {

            const star = document.createElement("i");


            if (i <= review.rating) {

                star.className = "fa-solid fa-star";

            } else {

                star.className = "fa-regular fa-star";

            }


            stars.appendChild(star);

        }


        // Review Message

        const message = document.createElement("p");

        message.textContent = review.message;


        reviewCard.append(name, stars, message);

        productReviewList.appendChild(reviewCard);

    });

}


// ======================================================
// ================= OPEN REVIEW FORM ===================
// ======================================================

writeReviewBtn.addEventListener("click", function () {

    productReviewForm.hidden =
        !productReviewForm.hidden;


    writeReviewBtn.setAttribute(
        "aria-expanded",
        !productReviewForm.hidden
    );


    reviewResult.textContent = "";


    if (!productReviewForm.hidden) {

        reviewName.focus();

    }

});


// ======================================================
// ================= SUBMIT REVIEW ======================
// ======================================================

productReviewForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = reviewName.value.trim();

    const rating = Number(reviewRating.value);

    const message = reviewMessage.value.trim();


    // Name Validation

    if (name.length < 2) {

        reviewResult.className = "error";

        reviewResult.textContent =
            "Name must contain at least 2 characters.";

        return;

    }


    // Rating Validation

    if (
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {

        reviewResult.className = "error";

        reviewResult.textContent =
            "Please select a rating.";

        return;

    }


    // Message Validation

    if (message.length < 5) {

        reviewResult.className = "error";

        reviewResult.textContent =
            "Review must contain at least 5 characters.";

        return;

    }


    // Create Review Object

    const newReview = {

        name: name,

        rating: rating,

        message: message,

        createdAt: new Date().toISOString()

    };


    try {

        const updatedReviews = [

            newReview,

            ...customerProductReviews

        ];


        localStorage.setItem(

            reviewStorageKey,

            JSON.stringify(updatedReviews)

        );


        customerProductReviews = updatedReviews;


        displayProductReviews();


        productReviewForm.reset();

        productReviewForm.hidden = true;


        writeReviewBtn.setAttribute(
            "aria-expanded",
            "false"
        );


        reviewResult.className = "success";

        reviewResult.textContent =
            "Your review has been saved on this device.";

    } catch {

        reviewResult.className = "error";

        reviewResult.textContent =
            "Your review could not be saved.";

    }

});


// ======================================================
// ================= EMAIL TO A FRIEND ==================
// ======================================================

const emailProduct =
    document.getElementById("email-product");


const productUrl = window.location.href;


const emailSubject = encodeURIComponent(
    detailProduct.name
);


const emailBody = encodeURIComponent(

    "Take a look at this product: " +
    detailProduct.name +
    " " +
    productUrl

);


emailProduct.href =
    `mailto:?subject=${emailSubject}&body=${emailBody}`;


// ======================================================
// ================= PRINT PRODUCT ======================
// ======================================================

const printProduct =
    document.getElementById("print-product");


printProduct.addEventListener("click", function () {

    window.print();

});


// ======================================================
// ================= PRODUCT SHARE ======================
// ======================================================

const shareFacebook =
    document.getElementById("share-facebook");

const shareTwitter =
    document.getElementById("share-twitter");

const sharePinterest =
    document.getElementById("share-pinterest");

const shareInstagram =
    document.getElementById("share-instagram");


const encodedProductUrl =
    encodeURIComponent(productUrl);


const encodedProductName =
    encodeURIComponent(detailProduct.name);


// Facebook

shareFacebook.href =
    `https://www.facebook.com/sharer/sharer.php?u=${encodedProductUrl}`;


// Twitter

shareTwitter.href =
    `https://twitter.com/intent/tweet?url=${encodedProductUrl}&text=${encodedProductName}`;


// Pinterest

sharePinterest.href =
    `https://pinterest.com/pin/create/button/?url=${encodedProductUrl}&description=${encodedProductName}`;


// Copy Product Link For Instagram

shareInstagram.addEventListener(
    "click",
    async function (event) {

        event.preventDefault();


        try {

            await navigator.clipboard.writeText(productUrl);

            showProductMessage("Product link copied.");

        } catch {

            showProductMessage(
                "Unable to copy the product link."
            );

        }

    }
);


// ======================================================
// ================= INITIAL LOAD =======================
// ======================================================

function initializeProductDetails() {

    displayProductDetails();

    preloadProductImages();

    displayMainImages();

    displayThumbnails();

    updateMainImage();

    displayProductColors();

    updateDetailQuantity(1);

    updateDetailWishlist();

    displayDataSheet();

    displayProductReviews();

    openProductTab("more-info");

    updateHeaderCounts();

}


initializeProductDetails();