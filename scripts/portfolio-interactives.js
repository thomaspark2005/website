/**
 * For controlling buttons, portfolio gallery, portfolio cards on the portfolio.html page
 */

// display buttons
const masonryButton = document.getElementById("masonry-button");
const listButton = document.getElementById("list-button");

// main filter button
const filterButton = document.getElementById("filter-button");

// actual filter buttons
const filterSelectors = document.querySelectorAll('[filter-by]');

// filter menu
const filterMenu = document.getElementById("filter-menu")

// portfolio gallery container
const portfolioGalleryDiv = document.getElementById("portfolio-gallery");
// divs (cards) within the portfolio gallery
const portfolioGalleryItems = document.querySelectorAll('.portfolio-gallery-container');

// portfolio nothing text
const portfolioNothing = document.getElementById("portfolio-gallery-nothing");

// check for max width and min width changes for mobile
const maxWidthQuery = window.matchMedia("(max-width: 1000px");
const minWidthQuery = window.matchMedia("(min-width: 1000px)");
const bigAhhDisplayQuery = window.matchMedia("(min-width: 1920px)");

let isMobile = false;
let isListActive = false;
let isFilterMenuActive = false;

let hiddenEntries = 0;

// set for all active filters
const activeTags = new Set();

/**
 * Essentially turns off or on filters too
 */
function toggleFilterMenu() {
    // turn on or off show class for filter menu div
    filterMenu.classList.toggle('show');

    // change color of filterButton
    filterButton.firstElementChild.classList.toggle('active');

    if (isFilterMenuActive) {
        // turning off filters
        filterButton.firstElementChild.textContent = 'Filters';
        isFilterMenuActive = false;

        // turn off all inner buttons and their filters
        filterSelectors.forEach(selector => {
            // check if inner button is active
            if (selector.classList.contains('active')) {
                // call turn off function, this will turn off all active tags too
                turnOffFilterButton(selector);
            }
        });

        updateFilters();
        hiddenEntries = 0;

    } else {
        // turning on filters
        filterButton.firstElementChild.textContent = 'Turn off filters';
        isFilterMenuActive = true;
    }
}

// handle filter selectors being clicked
let clickedFilter = 0;

// for each filter button...
filterSelectors.forEach(selector => {
    selector.addEventListener('click', handleFilterButtonClicked);
    // handle no mouse using enter
    selector.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleFilterButtonClicked(event);
        }
    });
});

function handleFilterButtonClicked(event) {
    clickedElement = event.currentTarget;

    // check for active
    if (clickedElement.classList.contains('active')) {
        turnOffFilterButton(clickedElement);
    } else {

        // change colors
        clickedElement.classList.add('active');

        // add a checkmark to the start of the text
        clickedElement.prepend('✓ ');

        // activate button's filter
        const buttonTag = clickedElement.getAttribute('filter-by');
        activeTags.add(buttonTag);
    }

    // update cards to be visible or not
    updateFilters();
}

/**
 * 
 * @param {*} button 
 */
function turnOffFilterButton(button) {
    // remove ' ✓' at front
    button.textContent = button.textContent.slice(2);

    // remove active class
    button.classList.remove('active');

    const buttonTag = button.getAttribute('filter-by');
    activeTags.delete(buttonTag);
}

/**
 * 
 */
function updateFilters() {

    portfolioGalleryItems.forEach(card => {
        // If no tags are selected, show everything
        if (activeTags.size === 0) {
            card.classList.remove('hidden');
        } else {
            const cardTags = card.getAttribute('filter-tags').split(',');

            const isMatch = [...activeTags].every(tag => cardTags.includes(tag));
            if (!isMatch) {
                if (!card.classList.contains('hidden')) {
                    card.classList.add('hidden');
                    hiddenEntries++;
                }
            } else {
                if (card.classList.contains('hidden')) {
                    card.classList.remove('hidden');
                    hiddenEntries--;
                }
            }

        }
    });

    if (hiddenEntries === portfolioGalleryItems.length) {
        portfolioNothing.classList.add('show');
    } else {
        portfolioNothing.classList.remove('show');
    }

    if (activeTags.size === 0) {
        portfolioNothing.classList.remove('show');
        hiddenEntries = 0;
    }
}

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

        // show 3 columns of cards
        portfolioGalleryDiv.style.columnCount = 3;
        portfolioGalleryDiv.style.columnGap = '2.5%';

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
                portfolioGalleryDiv.style.columnCount = 3;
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

// listening for changes in browser size
minWidthQuery.addEventListener('change', checkSize);
maxWidthQuery.addEventListener('change', checkSize);

// listeners for masonry and list buttons
masonryButton.addEventListener('click', convertToMasonry);
// handle no mouse using enter
masonryButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        convertToMasonry(event);
    }
});

listButton.addEventListener('click', convertToList);
// handle no mouse using enter
listButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        convertToList(event);
    }
});

// When filter button is pressed, call show filter pop up function
filterButton.addEventListener('click', toggleFilterMenu)
// handle no mouse using enter
filterButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        toggleFilterMenu(event);
    }
});