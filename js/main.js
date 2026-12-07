// Highlights the navigation link for the current page.
function setActiveNavigation() {
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const links = document.querySelectorAll(
        ".desktop-nav a, .drawer-links a"
    );

    links.forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
}

setActiveNavigation();

// Generates gallery cards using the collections data.
function renderGallery() {

    const gallery = document.getElementById("gallery-grid");

    if (!gallery) {
        return;
    }

    gallery.innerHTML = collections.map(function (item) {

        return `
            <div class="col-12 md:col-6 lg:col-3">

                <article class="card concert-card">

                    <img class="card-image"
                         src="${item.image}"
                         alt="${item.alt}"
                         loading="lazy">

                    <div class="card-body">

                        <h3 class="card-title">
                            ${item.title}
                        </h3>

                        <p class="card-category">
                            ${item.category}
                        </p>

                        <p class="card-description">
                            ${item.description}
                        </p>

                        <div class="card-actions">

                            <a class="btn-outline theme-secondary"
                               href="detail.html?id=${item.id}"
                               aria-label="View details for ${item.title}">
                                Details
                            </a>

                            <button class="btn-solid theme-primary save-button"
                                    type="button"
                                    data-id="${item.id}"
                                    aria-label="Save ${item.title}"
                                    aria-pressed="false">
                                Save
                            </button>

                        </div>

                    </div>

                </article>

            </div>
        `;

    }).join("");
}

renderGallery();

// Loads the collection selected through the page URL.
function renderDetail() {

    const title = document.getElementById("detail-title");

    if (!title) {
        return;
    }

    const parameters = new URLSearchParams(window.location.search);

    const selectedId = parameters.get("id");

    const item = collections.find(function (collection) {
        return collection.id === selectedId;
    }) || collections[0];

    document.title = item.title + " | WASI / LIVE";

    title.textContent = item.title;

    document.getElementById("detail-category").textContent =
        item.category;

    document.getElementById("detail-description").textContent =
        item.description;

    document.getElementById("detail-overview").textContent =
        item.overview;

    document.getElementById("detail-artist").textContent =
        item.artist;

    document.getElementById("detail-location").textContent =
        item.location;

    document.getElementById("detail-type").textContent =
        item.category;

    document.getElementById("detail-status").textContent =
        item.status;

    document.getElementById("detail-date").textContent =
        item.date || "Not specified";

    const image = document.getElementById("detail-image");

    image.src = item.image;
    image.alt = item.alt;

    const saveButton = document.getElementById("detail-save");

    saveButton.dataset.id = item.id;
    saveButton.setAttribute("aria-label", "Save " + item.title);
}

renderDetail();

// Validates the demonstration form and opens a confirmation.
function initializeContactForm() {

    const form = document.getElementById("contact-form");

    const dialog = document.getElementById(
        "confirmation-dialog"
    );

    if (!form || !dialog) {
        return;
    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        dialog.showModal();

        form.reset();

        const message = document.getElementById("message");

        message.dispatchEvent(new Event("input"));
    });

    const closeButtons = dialog.querySelectorAll(
        '[data-bs-dismiss="dialog"]'
    );

    closeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (dialog.open) {
                dialog.close();
            }
        });
    });
}

initializeContactForm();

// Updates the page theme and dark mode button.
function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-bs-theme",
        theme
    );

    const button = document.getElementById("theme-toggle");

    const darkMode = theme === "dark";

    if (button) {

        button.textContent =
            darkMode ? "Light mode" : "Dark mode";

        button.setAttribute(
            "aria-pressed",
            String(darkMode)
        );
    }
}

// Initializes the dark mode button and saved preference.
function initializeTheme() {

    const button = document.getElementById("theme-toggle");

    const savedTheme =
        localStorage.getItem("wasi-theme");

    applyTheme(savedTheme === "dark" ? "dark" : "light");

    if (!button) {
        return;
    }

    button.addEventListener("click", function () {

        const currentTheme =
            document.documentElement.getAttribute(
                "data-bs-theme"
            );

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

        localStorage.setItem("wasi-theme", newTheme);
    });
}

initializeTheme();

// Retrieves previously saved collection IDs.
function loadSavedItems() {

    try {

        const storedItems = JSON.parse(
            localStorage.getItem("wasi-saved") || "[]"
        );

        if (Array.isArray(storedItems)) {

            return storedItems.filter(function (id) {

                return collections.some(function (item) {
                    return item.id === id;
                });
            });
        }

        return [];

    } catch {

        return [];
    }
}

const savedItems = new Set(loadSavedItems());


// Updates the saved counter and all Save buttons.
function updateSavedInterface() {

    const counter = document.getElementById("saved-count");

    if (counter) {
        counter.textContent = savedItems.size;
    }

    const buttons = document.querySelectorAll(".save-button");

    buttons.forEach(function (button) {

        const id = button.dataset.id;

        const isSaved = savedItems.has(id);

        const item = collections.find(function (collection) {
            return collection.id === id;
        });

        button.textContent = isSaved ? "Saved ✓" : "Save";

        button.setAttribute(
            "aria-pressed",
            String(isSaved)
        );

        if (item) {

            button.setAttribute(
                "aria-label",
                (isSaved ? "Unsave " : "Save ") + item.title
            );
        }

        button.classList.toggle("is-saved", isSaved);
    });
}


// Toggles the saved state of a selected collection.
function toggleSavedItem(id) {

    if (savedItems.has(id)) {

        savedItems.delete(id);

    } else {

        savedItems.add(id);
    }

    localStorage.setItem(
        "wasi-saved",
        JSON.stringify([...savedItems])
    );

    updateSavedInterface();
}


// Adds click events to the Save buttons.
function initializeSavedButtons() {

    const buttons = document.querySelectorAll(".save-button");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            toggleSavedItem(button.dataset.id);

        });
    });

    updateSavedInterface();
}

initializeSavedButtons();

// Updates the contact message character count.
function initializeCharacterCounter() {

    const message = document.getElementById("message");

    const counter = document.getElementById("character-count");

    if (!message || !counter) {
        return;
    }

    // Calculates and displays the current message length.
    function updateCounter() {

        const currentLength = message.value.length;

        const maximumLength = message.maxLength;

        counter.textContent =
            currentLength + " / " + maximumLength + " characters";

        counter.classList.toggle(
            "limit-reached",
            currentLength >= maximumLength
        );
    }

    message.addEventListener("input", updateCounter);

    updateCounter();
}

initializeCharacterCounter();

// Expands or collapses the additional collection description.
function initializeReadMore() {

    const button = document.getElementById("read-more");

    const extraDescription = document.getElementById(
        "extra-description"
    );

    if (!button || !extraDescription) {
        return;
    }

    button.addEventListener("click", function () {

        const expanded =
            button.getAttribute("aria-expanded") === "true";

        extraDescription.hidden = expanded;

        button.setAttribute(
            "aria-expanded",
            String(!expanded)
        );

        button.textContent =
            expanded ? "Read more" : "Show less";
    });
}

initializeReadMore();

// Initializes the manually controlled featured hero.
function initializeHero() {

    const image = document.getElementById("hero-image");

    if (!image) {
        return;
    }

    const featuredItems = collections.slice(0, 3);

    const previous = document.getElementById("hero-previous");

    const next = document.getElementById("hero-next");

    const dots = document.querySelectorAll(".hero-dot");

    let currentSlide = 0;

    // Displays the selected featured photograph.
    function showSlide(index) {

        currentSlide =
            (index + featuredItems.length) %
            featuredItems.length;

        const item = featuredItems[currentSlide];

        image.src = item.image;

        image.alt = item.alt;

        dots.forEach(function (dot, dotIndex) {

            const selected = dotIndex === currentSlide;

            dot.classList.toggle("active", selected);

            dot.setAttribute(
                "aria-pressed",
                String(selected)
            );
        });
    }

    previous.addEventListener("click", function () {

        showSlide(currentSlide - 1);
    });

    next.addEventListener("click", function () {

        showSlide(currentSlide + 1);
    });

    dots.forEach(function (dot) {

        dot.addEventListener("click", function () {

            showSlide(Number(dot.dataset.slide));
        });
    });

    showSlide(0);
}

initializeHero();