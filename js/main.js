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