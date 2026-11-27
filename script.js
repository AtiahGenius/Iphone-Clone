

/* DESKTOP HOVER MEGA MENU */

const globalHeader = document.getElementById("globalHeader");
const megaMenu = document.getElementById("megaMenu");
const desktopNavLinks = document.querySelectorAll(".nav-links a");

let menuCloseTimer;

// Open the mega menu when a desktop navigation item is hovered.
desktopNavLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    clearTimeout(menuCloseTimer);
    megaMenu.classList.add("open");
  });

  link.addEventListener("focus", () => {
    clearTimeout(menuCloseTimer);
    megaMenu.classList.add("open");
  });
});

// Keep the menu open while the pointer moves into the menu.
megaMenu.addEventListener("mouseenter", () => {
  clearTimeout(menuCloseTimer);
});

// Close the menu after the pointer leaves the header.
globalHeader.addEventListener("mouseleave", () => {
  menuCloseTimer = setTimeout(() => {
    megaMenu.classList.remove("open");
  }, 180);
});

// Close the menu when the visitor clicks outside the header.
document.addEventListener("click", (event) => {
  if (!globalHeader.contains(event.target)) {
    megaMenu.classList.remove("open");
  }
});


/* MOBILE NAVIGATION */

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileNavPanel = document.getElementById("mobileNavPanel");

mobileMenuToggle.addEventListener("click", () => {
  const isOpen = mobileNavPanel.classList.toggle("open");

  mobileMenuToggle.innerHTML = isOpen
    ? '<i class="bi bi-x-lg"></i>'
    : '<i class="bi bi-list"></i>';

  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after selecting a navigation link.
mobileNavPanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNavPanel.classList.remove("open");
    mobileMenuToggle.innerHTML = '<i class="bi bi-list"></i>';
    mobileMenuToggle.setAttribute("aria-expanded", "false");
  });
});


/* PRODUCT NAVIGATION VISIBILITY  */

const heroSection = document.getElementById("hero");
const productNav = document.getElementById("productNav");

function updateProductNavigation() {
  if (!heroSection || !productNav) return;

  // Find the bottom edge of the hero relative to the document.
  const heroBottom =
    heroSection.getBoundingClientRect().bottom + window.scrollY;

  // Only show the product navigation after passing the hero.
  const hasPassedHero = window.scrollY >= heroBottom;

  // CSS handles the visibility animation.
  productNav.classList.toggle("is-visible", hasPassedHero);
}

// Check the correct state when the page first loads.
updateProductNavigation();

// Check again whenever the visitor scrolls.
window.addEventListener("scroll", updateProductNavigation, {
  passive: true
});

// Recalculate the hero boundary if the viewport changes size.
window.addEventListener("resize", updateProductNavigation);


/* HIGHLIGHTS CAROUSEL */

const highlightsSlides = document.getElementById("highlightsSlides");
const highlightSlideItems = document.querySelectorAll(".highlight-slide");
const highlightDots = document.querySelectorAll(".carousel-dot");
const highlightPlay = document.getElementById("highlightPlay");

let currentSlide = 3;
let carouselInterval = null;
let isPlaying = false;

// Calculate the position of a slide inside the carousel.
function getSlidePosition(index) {
  const slide = highlightSlideItems[index];

  if (!slide) return 0;

  return slide.offsetLeft - highlightsSlides.offsetLeft;
}

// Update the active carousel pagination indicator.
function updateHighlightDots() {
  highlightDots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

// Move the carousel to the selected slide.
function goToHighlight(index) {
  currentSlide =
    (index + highlightSlideItems.length) % highlightSlideItems.length;

  highlightsSlides.scrollTo({
    left: getSlidePosition(currentSlide),
    behavior: "smooth"
  });

  updateHighlightDots();
}

// Clicking a pagination dot opens its corresponding slide.
highlightDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    stopCarousel();
    goToHighlight(index);
  });
});

// Keep pagination synchronized with manual swiping.
let carouselScrollTimer;

highlightsSlides.addEventListener("scroll", () => {
  clearTimeout(carouselScrollTimer);

  carouselScrollTimer = setTimeout(() => {
    const trackRect = highlightsSlides.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    highlightSlideItems.forEach((slide, index) => {
      const slideRect = slide.getBoundingClientRect();
      const slideCenter = slideRect.left + slideRect.width / 2;
      const distance = Math.abs(trackCenter - slideCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    currentSlide = closestIndex;
    updateHighlightDots();
  }, 100);
});


/* CAROUSEL PLAY AND PAUSE  */

// Start automatic movement through the highlight slides.
function startCarousel() {
  if (isPlaying) return;

  isPlaying = true;

  highlightPlay.innerHTML = '<i class="bi bi-pause-fill"></i>';
  highlightPlay.setAttribute("aria-label", "Pause carousel");

  carouselInterval = setInterval(() => {
    goToHighlight(currentSlide + 1);
  }, 5000);
}

// Stop automatic carousel movement.
function stopCarousel() {
  isPlaying = false;
  clearInterval(carouselInterval);
  carouselInterval = null;

  highlightPlay.innerHTML = '<i class="bi bi-play-fill"></i>';
  highlightPlay.setAttribute("aria-label", "Play carousel");
}

// Toggle carousel playback.
highlightPlay.addEventListener("click", () => {
  if (isPlaying) {
    stopCarousel();
  } else {
    startCarousel();
  }
});

// Start with the A19 chip slide, matching your reference screenshot.
window.addEventListener("load", () => {
  goToHighlight(3);
});

