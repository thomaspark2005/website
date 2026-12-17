/**
 * Immutable interactive bits of my website including:
 * Contact button for email
 * Menu burger icon for mobile website
 */

// Load in both email buttons, one for normal site, one for mobile
const emailButton = document.getElementById("mailIcon");
const emailButtonMobile = document.getElementById("mailIconMobile");

// Background that slides in first
const docBG = document.getElementById("doc-bg")

// Container for text and cancel button
const emailBG = document.getElementById('email-box-box');

// Cancel button
const cancelEmailButton = document.getElementById('email-cancel-button');

// Menu burger icon
const menuBurger = document.getElementById('burger');

// menu bar
const menuBar = document.getElementById('topMenuBar');

// dropdown menu
const dropdownMenu = document.getElementById('dropdown-menu');

// item in dropdown menu that closes dropdown
const currentpage = document.getElementById('closeit');

// random color list
const colorChoices = [
    "#3136C4", // blue
    "#EF476F", // red
    "#21A0A0", // green
    "#FFBC42" // yellow
];

// bool for controlling dropdown
let isDropdownOpen = false;

/**
 * This function shows the email pop up, and is called for both the regular and mobile email buttons when they are clicked
 */
function showEmailPopUp(event) {
    docBG.style.bottom = '0%';
    docBG.style.opacity = '0.35';

    emailBG.style.bottom = '0%';

    // Stop the page from scrolling
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';
}

/**
 * This function closes the email pop up 
 */
function closeEmailPopUp(event) {
    docBG.style.bottom = '100%';
    docBG.style.opacity = '0';

    emailBG.style.bottom = '100%';

    // Re-enable page scrolling
    document.body.style.overflow = '';
    document.body.style.height = '';
}

/**
 * This function opens the mobile menu
 */
function toggleMobileMenu(event) {
    dropdownMenu.classList.toggle('toggled');

    isDropdownOpen = !isDropdownOpen;

    // change text from menu to close if its menu
    if (menuBurger.firstElementChild.textContent === 'menu') {
        menuBurger.firstElementChild.textContent = 'close';
    }
    else {
        menuBurger.firstElementChild.textContent = 'menu';
    }
}

/**
 * Scrolls to the top of the page, called by back to top button
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/**
 * This function randomly colors the background-color of all the elements in colorElements
 */
function randomlyColor() {
    // all elements that will get colored will be put in one list
    const colorElements = document.querySelectorAll('.button1');

    let randomInt = 0;
    let prev = 0;

    colorElements.forEach(element => {
        // no repeats!!
        while (randomInt === prev) {
            randomInt = Math.floor(Math.random() * 4);
        }
        prev = randomInt;
        element.style.backgroundColor = colorChoices[randomInt];
    });
}

// randomlyColor();


// When either email button is pressed, call the email pop up function
emailButton.addEventListener('click', showEmailPopUp)
// handle no mouse using enter
emailButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        showEmailPopUp(event);
    }
});

emailButtonMobile.addEventListener('click', showEmailPopUp)

// When the cancel button is clicked, make it go away
cancelEmailButton.addEventListener('click', closeEmailPopUp);
// handle no mouse using enter
cancelEmailButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        closeEmailPopUp(event);
    }
});

// When menu burger is clicked, open mobile menu
menuBurger.addEventListener('click', toggleMobileMenu)

closeit.addEventListener('click', toggleMobileMenu)

window.addEventListener('scroll', (event) => {
    if (isDropdownOpen === true) { toggleMobileMenu() }
});