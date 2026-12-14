document.addEventListener('DOMContentLoaded', function () {

    // Close mobile navbar after navigation
    const navbarMenu = document.getElementById('mainNavbar');

    const navLinks = document.querySelectorAll(
        '#mainNavbar .nav-link'
    );

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {

            if (
                navbarMenu &&
                typeof bootstrap !== 'undefined' &&
                window.innerWidth < 992
            ) {
                const instance = bootstrap.Collapse.getOrCreateInstance(
                    navbarMenu,
                    { toggle: false }
                );

                instance.hide();
            }
        });
    });

    // Automatic copyright year
    const yearElement = document.getElementById('current-year');

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
