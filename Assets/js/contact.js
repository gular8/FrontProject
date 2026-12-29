// ======================================================
// ================= CONTACT ELEMENTS ===================
// ======================================================

const contactForm = document.getElementById("contact-form");

const contactName = document.getElementById("contact-name");

const contactEmail = document.getElementById("contact-email");

const contactMessage = document.getElementById("contact-message");

const nameError = document.getElementById("name-error");

const emailError = document.getElementById("email-error");

const messageError = document.getElementById("message-error");

const formResult = document.getElementById("form-result");


// ======================================================
// ================= MAP ELEMENTS =======================
// ======================================================

const mapWrapper = document.getElementById("map-wrapper");

const mapFullscreenBtn = document.getElementById("map-fullscreen-btn");

const mapIcon = mapFullscreenBtn.querySelector("i");


// ======================================================
// ================= VALIDATION CONSTANTS ===============
// ======================================================

const minNameLength = 2;

const maxNameLength = 80;

const minMessageLength = 10;

const maxMessageLength = 2000;


// ======================================================
// ================= SHOW ERROR =========================
// ======================================================

function showError(input, errorElement, message) {

    input.classList.add("invalid");

    input.setAttribute("aria-invalid", "true");

    errorElement.textContent = message;

}


// ======================================================
// ================= CLEAR ERROR ========================
// ======================================================

function clearError(input, errorElement) {

    input.classList.remove("invalid");

    input.setAttribute("aria-invalid", "false");

    errorElement.textContent = "";

}


// ======================================================
// ================= NAME VALIDATION ====================
// ======================================================

function validateName() {

    let name = contactName.value.trim();

    let nameRegex = /^[\p{L}\p{M}]+(?:[ '\u2019-]+[\p{L}\p{M}]+)*$/u;


    // Empty Name

    if (name === "") {

        showError(
            contactName,
            nameError,
            "Name is required."
        );

        return false;
    }


    // Minimum Length

    if (name.length < minNameLength) {

        showError(
            contactName,
            nameError,
            "Name must contain at least 2 characters."
        );

        return false;
    }


    // Maximum Length

    if (name.length > maxNameLength) {

        showError(
            contactName,
            nameError,
            "Name cannot exceed 80 characters."
        );

        return false;
    }


    // Name Format

    if (!nameRegex.test(name)) {

        showError(
            contactName,
            nameError,
            "Please enter a valid name without numbers."
        );

        return false;
    }


    clearError(contactName, nameError);

    return true;

}


// ======================================================
// ================= EMAIL VALIDATION ===================
// ======================================================

function validateEmail() {

    let email = contactEmail.value.trim();

    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // Empty Email

    if (email === "") {

        showError(
            contactEmail,
            emailError,
            "Email is required."
        );

        return false;
    }


    // Email Format

    if (!emailRegex.test(email) ||
        !contactEmail.checkValidity()) {

        showError(
            contactEmail,
            emailError,
            "Please enter a valid email address."
        );

        return false;
    }


    clearError(contactEmail, emailError);

    return true;

}


// ======================================================
// ================= MESSAGE VALIDATION =================
// ======================================================

function validateMessage() {

    let message = contactMessage.value.trim();


    // Empty Message

    if (message === "") {

        showError(
            contactMessage,
            messageError,
            "Message is required."
        );

        return false;
    }


    // Minimum Length

    if (message.length < minMessageLength) {

        showError(
            contactMessage,
            messageError,
            "Message must contain at least 10 characters."
        );

        return false;
    }


    // Maximum Length

    if (message.length > maxMessageLength) {

        showError(
            contactMessage,
            messageError,
            "Message cannot exceed 2000 characters."
        );

        return false;
    }


    clearError(contactMessage, messageError);

    return true;

}


// ======================================================
// ================= FORM RESULT ========================
// ======================================================

function showFormResult(message, type) {

    formResult.textContent = message;

    formResult.classList.remove("success", "error");

    formResult.classList.add(type);

}


// ======================================================
// ================= CLEAR FORM RESULT ==================
// ======================================================

function clearFormResult() {

    formResult.textContent = "";

    formResult.classList.remove("success", "error");

}


// ======================================================
// ================= REAL TIME VALIDATION ===============
// ======================================================


// Name Validation

contactName.addEventListener("blur", function () {

    validateName();

});


contactName.addEventListener("input", function () {

    clearFormResult();

    if (contactName.classList.contains("invalid")) {

        validateName();
    }

});


// Email Validation

contactEmail.addEventListener("blur", function () {

    validateEmail();

});


contactEmail.addEventListener("input", function () {

    clearFormResult();

    if (contactEmail.classList.contains("invalid")) {

        validateEmail();
    }

});


// Message Validation

contactMessage.addEventListener("blur", function () {

    validateMessage();

});


contactMessage.addEventListener("input", function () {

    clearFormResult();

    if (contactMessage.classList.contains("invalid")) {

        validateMessage();
    }

});


// ======================================================
// ================= SUBMIT CONTACT FORM ================
// ======================================================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Validate All Inputs

    let isNameValid = validateName();

    let isEmailValid = validateEmail();

    let isMessageValid = validateMessage();


    // Check Validation Results

    if (!isNameValid || !isEmailValid || !isMessageValid) {

        showFormResult(
            "Please correct the errors above.",
            "error"
        );


        // Focus First Invalid Input

        let firstInvalidInput =
            contactForm.querySelector(".invalid");


        if (firstInvalidInput) {

            firstInvalidInput.focus();
        }

        return;
    }


    // Prepare Contact Data

    let contactData = {

        name: contactName.value.trim(),

        email: contactEmail.value.trim(),

        message: contactMessage.value.trim()

    };


    // Backend connection will be added here

    handleContactMessage(contactData);

});


// ======================================================
// ================= HANDLE CONTACT MESSAGE =============
// ======================================================

function handleContactMessage(contactData) {

    if (!contactData.name ||
        !contactData.email ||
        !contactData.message) {

        return;
    }


    // Frontend Demo

    showFormResult(
        "Form validated successfully. Email delivery is not connected yet.",
        "success"
    );


    clearError(contactName, nameError);

    clearError(contactEmail, emailError);

    clearError(contactMessage, messageError);

}


// ======================================================
// ================= MAP FULLSCREEN =====================
// ======================================================

function updateMapIcon(isFullscreen) {

    if (isFullscreen) {

        mapIcon.className = "fa-solid fa-compress";

        mapFullscreenBtn.setAttribute(
            "aria-label",
            "Exit fullscreen"
        );

        mapFullscreenBtn.setAttribute(
            "aria-pressed",
            "true"
        );

        mapFullscreenBtn.title = "Exit fullscreen";

    } else {

        mapIcon.className = "fa-solid fa-expand";

        mapFullscreenBtn.setAttribute(
            "aria-label",
            "Enter fullscreen"
        );

        mapFullscreenBtn.setAttribute(
            "aria-pressed",
            "false"
        );

        mapFullscreenBtn.title = "Enter fullscreen";
    }

}


// ======================================================
// ================= OPEN FALLBACK MAP ==================
// ======================================================

function openFallbackMap() {

    mapWrapper.classList.add("fullscreen");

    document.body.classList.add("map-open");

    updateMapIcon(true);

    mapFullscreenBtn.focus();

}


// ======================================================
// ================= CLOSE FALLBACK MAP =================
// ======================================================

function closeFallbackMap() {

    mapWrapper.classList.remove("fullscreen");

    document.body.classList.remove("map-open");

    updateMapIcon(false);

    mapFullscreenBtn.focus();

}


// ======================================================
// ================= TOGGLE FULLSCREEN ==================
// ======================================================

async function toggleMapFullscreen() {


    // Exit Native Fullscreen

    if (document.fullscreenElement === mapWrapper) {

        try {

            await document.exitFullscreen();

        } catch {

            updateMapIcon(
                document.fullscreenElement === mapWrapper
            );
        }

        return;
    }


    // Exit CSS Fullscreen

    if (mapWrapper.classList.contains("fullscreen")) {

        closeFallbackMap();

        return;
    }


    // Open Native Fullscreen

    if (mapWrapper.requestFullscreen &&
        document.fullscreenEnabled) {

        try {

            await mapWrapper.requestFullscreen();

            updateMapIcon(true);

        } catch {

            openFallbackMap();
        }

    } else {

        // Alternative Fullscreen For Unsupported Browsers

        openFallbackMap();
    }

}


// ======================================================
// ================= MAP BUTTON EVENT ===================
// ======================================================

mapFullscreenBtn.addEventListener("click", function () {

    toggleMapFullscreen();

});


// ======================================================
// ================= FULLSCREEN CHANGE EVENT ============
// ======================================================

document.addEventListener("fullscreenchange", function () {

    let isFullscreen =
        document.fullscreenElement === mapWrapper;

    updateMapIcon(isFullscreen);

});


// ======================================================
// ================= ESCAPE KEY EVENT ===================
// ======================================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (mapWrapper.classList.contains("fullscreen")) {

            closeFallbackMap();
        }
    }

});