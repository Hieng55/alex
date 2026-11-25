const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("load", () => {
  const anchor = decodeURIComponent(window.location.hash.slice(1));
  const target = anchor ? document.getElementById(anchor) : null;
  if (target) requestAnimationFrame(() => target.scrollIntoView());
});

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navigation.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1120) setMenu(false);
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const mobileTabs = [...document.querySelectorAll("[data-mobile-tab]")];
const mobileSections = mobileTabs
  .map((tab) => document.getElementById(tab.dataset.mobileTab))
  .filter(Boolean);

if (mobileTabs.length && mobileSections.length) {
  let mobileNavFrame;

  function updateMobileNavigation() {
    const marker = window.scrollY + window.innerHeight * 0.42;
    let currentSection = mobileSections[0].id;

    mobileSections.forEach((section) => {
      if (section.offsetTop <= marker) currentSection = section.id;
    });

    mobileTabs.forEach((tab) => {
      const isActive = tab.dataset.mobileTab === currentSection;
      tab.classList.toggle("is-active", isActive);
      if (isActive) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });

    mobileNavFrame = undefined;
  }

  window.addEventListener("scroll", () => {
    if (!mobileNavFrame) mobileNavFrame = requestAnimationFrame(updateMobileNavigation);
  }, { passive: true });
  window.addEventListener("resize", updateMobileNavigation);
  updateMobileNavigation();
}

const reviewTrack = document.querySelector("[data-review-track]");
const reviewPrev = document.querySelector("[data-review-prev]");
const reviewNext = document.querySelector("[data-review-next]");

if (reviewTrack && reviewPrev && reviewNext) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function reviewStep() {
    const card = reviewTrack.querySelector(".review-card");
    const gap = Number.parseFloat(getComputedStyle(reviewTrack).gap) || 16;
    return card ? card.getBoundingClientRect().width + gap : reviewTrack.clientWidth;
  }

  function updateReviewControls() {
    const maxScroll = reviewTrack.scrollWidth - reviewTrack.clientWidth;
    reviewPrev.disabled = reviewTrack.scrollLeft <= 1;
    reviewNext.disabled = reviewTrack.scrollLeft >= maxScroll - 1;
  }

  function moveReviews(direction) {
    reviewTrack.scrollBy({
      left: direction * reviewStep(),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }

  reviewPrev.addEventListener("click", () => moveReviews(-1));
  reviewNext.addEventListener("click", () => moveReviews(1));
  reviewTrack.addEventListener("scroll", updateReviewControls, { passive: true });
  reviewTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveReviews(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveReviews(1);
    }
  });
  window.addEventListener("resize", updateReviewControls);
  updateReviewControls();
}

const galleryDialog = document.querySelector("[data-gallery-dialog]");
const galleryDialogImage = document.querySelector("[data-gallery-image]");
const galleryDialogCaption = document.querySelector("[data-gallery-caption]");
const galleryClose = document.querySelector("[data-gallery-close]");
const galleryPrev = document.querySelector("[data-gallery-prev]");
const galleryNext = document.querySelector("[data-gallery-next]");
const galleryItems = [...document.querySelectorAll("[data-gallery-item]")];
let activeGalleryIndex = 0;

if (galleryDialog && galleryDialogImage && galleryDialogCaption && galleryClose && galleryPrev && galleryNext) {
  const showGalleryImage = (index) => {
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    const image = item?.querySelector("img");
    if (!image) return;
    galleryDialogImage.src = image.currentSrc || image.src;
    galleryDialogImage.alt = image.alt;
    galleryDialogCaption.textContent = item.dataset.caption || image.alt;
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      showGalleryImage(index);
      document.body.classList.add("dialog-open");
      galleryDialog.showModal();
    });
  });

  galleryPrev.addEventListener("click", () => showGalleryImage(activeGalleryIndex - 1));
  galleryNext.addEventListener("click", () => showGalleryImage(activeGalleryIndex + 1));
  galleryClose.addEventListener("click", () => galleryDialog.close());
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showGalleryImage(activeGalleryIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showGalleryImage(activeGalleryIndex + 1);
    }
  });
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    galleryDialogImage.removeAttribute("src");
    galleryDialogImage.alt = "";
    galleryDialogCaption.textContent = "";
  });
}
