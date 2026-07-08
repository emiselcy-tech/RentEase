document.addEventListener("DOMContentLoaded", function () {

    /* ----------------------------
       1. BROWSE PRODUCTS BUTTON
    -----------------------------*/
    const browseBtn = document.getElementById("browseBtn");

    if (browseBtn) {
        browseBtn.addEventListener("click", function () {
            window.location.href = "products.html";
        });
    }


    /* ----------------------------
       2. PRODUCT SEARCH FEATURE
    -----------------------------*/
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {

        const productCards = document.querySelectorAll(".product-card");

        searchInput.addEventListener("keyup", function () {

            let value = searchInput.value.toLowerCase().trim();

            productCards.forEach(card => {

                let titleElement = card.querySelector("h3");

                if (titleElement) {
                    let title = titleElement.innerText.toLowerCase();

                    if (title.includes(value)) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                }

            });

        });
    }

});