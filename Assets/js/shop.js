// ================= SHOP ELEMENTS =================

const shopSection = document.querySelector(".shop-section");

const shopProducts = document.getElementById("shop-products");

const paginationSection = document.querySelector(".pagination-section");

const paginationList = document.getElementById("pagination-list");


// ================= SHOP VARIABLES =================

let currentPage = 1;

const totalPages = 6;

let filteredProducts = [...products];


// ================= DISPLAY SHOP PRODUCTS =================

function displayShopProducts(productList) {

    shopProducts.innerHTML = "";


    // Empty Product List

    if (productList.length === 0) {

        searchMessage.textContent = "No products found.";

        shopSection.classList.add("no-results");

        paginationSection.hidden = true;

        return;
    }


    searchMessage.textContent = "";

    shopSection.classList.remove("no-results");

    paginationSection.hidden = false;


    // Create Product Cards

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


        shopProducts.innerHTML += `

            <article class="product-card"
                     data-id="${product.id}">

                <!-- Product Image -->

                <div class="product-image">

                    <a href="./product-details.html?id=${product.id}">

                        <img src="${product.image}"
                             alt="${product.name}"
                             width="370"
                             height="440"
                             loading="lazy">

                    </a>


                    <!-- Wishlist -->

                    <button type="button"
                            class="wishlist-icon ${activeClass}"
                            aria-label="Wishlist ${product.name}"
                            aria-pressed="${isFavorite}">

                        <i class="${heartClass}"></i>

                    </button>


                    <!-- New Label -->

                    ${newLabel}

                </div>


                <!-- Product Content -->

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


                    <!-- Add To Cart -->

                    <button type="button"
                            class="add-cart-btn">

                        Add to Cart

                    </button>

                </div>

            </article>

        `;

    });

}


// ================= DISPLAY PAGINATION =================

function displayPagination() {

    paginationList.innerHTML = "";


    // Page Numbers

    for (let i = 1; i <= totalPages; i++) {

        let listItem = document.createElement("li");

        let pageButton = document.createElement("button");

        pageButton.type = "button";

        pageButton.className = "page-btn";

        pageButton.textContent = i;


        // Active Page

        if (i === currentPage) {

            pageButton.classList.add("active");

            pageButton.setAttribute("aria-current", "page");
        }


        // Page Click Event

        pageButton.addEventListener("click", function () {

            changePage(i);

        });


        listItem.appendChild(pageButton);

        paginationList.appendChild(listItem);

    }


    // Next Page Arrow

    let nextItem = document.createElement("li");

    let nextButton = document.createElement("button");

    nextButton.type = "button";

    nextButton.className = "pagination-arrow";

    nextButton.setAttribute("aria-label", "Next page");

    nextButton.innerHTML = `

        <i class="fa-solid fa-angle-right"></i>

    `;


    nextButton.addEventListener("click", function () {

        nextPage();

    });


    nextItem.appendChild(nextButton);

    paginationList.appendChild(nextItem);

}


// ================= CHANGE PAGE =================

function changePage(pageNumber) {

    if (pageNumber < 1 || pageNumber > totalPages) {

        return;
    }

    currentPage = pageNumber;

    displayShopProducts(filteredProducts);

    displayPagination();

    updateWishlistIcons();


    // Scroll To Products

    shopSection.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ================= NEXT PAGE =================

function nextPage() {

    if (currentPage === totalPages) {

        currentPage = 1;

    } else {

        currentPage++;
    }

    changePage(currentPage);

}


// ================= SEARCH PRODUCTS =================

function searchShopProducts(searchValue) {

    let value = searchValue.trim().toLowerCase();


    filteredProducts = products.filter(product => {

        let productName = product.name.toLowerCase();

        return productName.includes(value);

    });


    currentPage = 1;

    displayShopProducts(filteredProducts);

    displayPagination();

    updateWishlistIcons();

}


// ================= SEARCH FORM EVENT =================

if (searchForm && searchInput) {

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        searchShopProducts(searchInput.value);

        searchForm.classList.remove("active");


        shopSection.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

}


// ================= CLEAR SEARCH =================

if (searchInput) {

    searchInput.addEventListener("input", function () {

        if (this.value.trim() === "") {

            filteredProducts = [...products];

            currentPage = 1;

            displayShopProducts(filteredProducts);

            displayPagination();

            updateWishlistIcons();
        }

    });

}


// ================= SEARCH FROM URL =================

function checkSearchParameter() {

    const parameters = new URLSearchParams(
        window.location.search
    );

    let searchValue = parameters.get("q");


    if (searchValue && searchInput) {

        searchInput.value = searchValue;

        searchShopProducts(searchValue);

    } else {

        displayShopProducts(filteredProducts);

        displayPagination();
    }

}


// ================= INITIAL LOAD =================

function initializeShopPage() {

    checkSearchParameter();

    updateHeaderCounts();

    updateWishlistIcons();

}


initializeShopPage();