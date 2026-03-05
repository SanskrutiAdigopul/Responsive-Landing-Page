document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");

    // Add scroll event listener to window
    window.addEventListener("scroll", () => {
        // If scrolled down more than 50px, add the 'scrolled' class
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            // Otherwise remove it to revert to transparent styling
            navbar.classList.remove("scrolled");
        }
    });
});
