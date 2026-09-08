/**
 * This script gets all the clickable buttons on the portfolio and blog pages
 */

const galleryCards = document.querySelectorAll(".portfolio-gallery-container");

let clickedElement = 0;

galleryCards.forEach(card => {
    card.addEventListener('click', function (event) {
        clickedElement = event.currentTarget;
        // HTML validator says I can't have two things with the wip id...
        if (clickedElement.id === "wip2") {
            window.location.href = "wip.html";
        } else {
            window.location.href = clickedElement.id + ".html";
        }
    });
});