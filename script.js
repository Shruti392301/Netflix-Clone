
const container = document.getElementById("movieContainer");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

// Move movies towards right
function scrollRightMovies() {
    container.scrollBy({
        left: 500,
        behavior: "smooth"
    });
}

// Move movies towards left
function scrollLeftMovies() {
    container.scrollBy({
        left: -500,
        behavior: "smooth"
    });
}

// Show and hide buttons
function updateButtons() {

    leftBtn.style.display =
        container.scrollLeft > 0 ? "block" : "none";

    rightBtn.style.display =
        container.scrollLeft + container.clientWidth <
        container.scrollWidth - 1 ? "block" : "none";
}

// Detect scrolling
container.addEventListener("scroll", updateButtons);

// Check buttons when page loads
window.addEventListener("load", updateButtons);
window.addEventListener("resize", updateButtons);
