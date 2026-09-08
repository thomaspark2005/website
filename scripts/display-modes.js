/**
 * For controlling buttons, portfolio gallery, portfolio cards on the portfolio.html page
 */

const masonryButton = document.getElementById("masonry-button");
const listButton = document.getElementById("list-button");

// portfolio gallery container
const portfolioGalleryDiv = document.getElementById("portfolio-gallery");
// divs (cards) within the portfolio gallery
const portfolioGalleryItems = document.querySelectorAll('.portfolio-gallery-container');

// check for max width and min width changes for mobile
const maxWidthQuery = window.matchMedia("(max-width: 1000px");
const minWidthQuery = window.matchMedia("(min-width: 1000px)");
const bigAhhDisplayQuery = window.matchMedia("(min-width: 1920px)");

let isMobile = false;
let isListActive = false;

/**
 * Converts portfolio gallery into a linear, top-down list
 * @param {*} event 
 */
function convertToList(event) {
    // if the display is masonry
    if (!isListActive) {

        // change check marks around 
        masonryButton.firstElementChild.textContent = "check_box_outline_blank";
        listButton.firstElementChild.textContent = "check_box";

        // change style of whole div to be one column
        portfolioGalleryDiv.style.columnCount = 1;
        portfolioGalleryDiv.style.columnGap = 0;

        // for each card, toggle the class "list-form"
        portfolioGalleryItems.forEach(item => {
            item.classList.toggle('list-form');
        });

        isListActive = true;
    }
}

/**
 * Converts portfolio gallery into a non-linear, brick-like display
 * @param {*} event 
 */
function convertToMasonry(event) {
    // if the display is list
    if (isListActive) {

        // switch around check boxes
        masonryButton.firstElementChild.textContent = "check_box";
        listButton.firstElementChild.textContent = "check_box_outline_blank";

        if (window.matchMedia("(min-width: 1920px)").matches) {
            // show 3 columns of 
            portfolioGalleryDiv.style.columnCount = 3;
            portfolioGalleryDiv.style.columnGap = '5%';
        } else {
            // show 2 columns of 
            portfolioGalleryDiv.style.columnCount = 2;
            portfolioGalleryDiv.style.columnGap = '5%';
        }

        portfolioGalleryItems.forEach(item => {
            item.classList.toggle('list-form');
        });

        isListActive = false;
    }
}

/**
 * Toggles the list-form class in normal-style.css
 */
function toggleListConversion() {
    portfolioGalleryItems.forEach(item => {
        item.classList.toggle('list-form');
    });
}

/**
 * Checks the size of the screen whenever a change is detected
 * @param {*} e 
 */
function checkSize(e) {
    if (e.matches) {
        if (isListActive) {
            toggleListConversion();
        } else {
            if (isMobile) {
                portfolioGalleryDiv.style.columnCount = 2;
                portfolioGalleryDiv.style.columnGap = '5%';
                isMobile = false;
            } else {
                portfolioGalleryDiv.style.columnCount = 1;
                portfolioGalleryDiv.style.columnGap = 0;
                isMobile = true;
            }
        }
    }
}

minWidthQuery.addEventListener('change', checkSize);
maxWidthQuery.addEventListener('change', checkSize);

masonryButton.addEventListener('click', convertToMasonry);
listButton.addEventListener('click', convertToList);