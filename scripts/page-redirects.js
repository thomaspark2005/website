/**
 * This script gets all the clickable gallery entries on the portfolio and blog pages
 */

const galleryCards = document.querySelectorAll(".portfolio-gallery-container");

let clickedElement = 0;

galleryCards.forEach(card => {
    card.addEventListener('click', handleRedirect);

    // handle no mouse using enter
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleRedirect(event);
        }
    });
});

function handleRedirect(event) {
    clickedElement = event.currentTarget;
    // Check if id minus last number is "wip"
    if (clickedElement.id.slice(0, -1) === "wip") {
        window.location.href = "wip.html";
    } else {
        window.location.href = clickedElement.id + ".html";
    }
}