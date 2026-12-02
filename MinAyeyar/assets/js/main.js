
/* ==========================================
   MIN AYEYAR - MAIN JAVASCRIPT
========================================== */

$(document).ready(function () {

    console.log("Min Ayeyar Restaurant - Website Loaded");

    // Close mobile navbar after clicking a link
    $(".navbar-nav .nav-link").on("click", function () {

        const navbar = document.getElementById("mainNavbar");

        if (navbar && navbar.classList.contains("show")) {
            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbar,
                { toggle: false }
            );

            collapse.hide();
        }

    });

});
