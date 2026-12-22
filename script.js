const pageLoader = document.querySelector(".page-loader");
if (pageLoader && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const minimumLoaderDuration = 3000;
  const loaderStartedAt = performance.now();
  document.documentElement.classList.add("is-loading");
  const dismissLoader = () => {
    const remainingDuration = Math.max(
      0,
      minimumLoaderDuration - (performance.now() - loaderStartedAt),
    );
    window.setTimeout(() => document.documentElement.classList.remove("is-loading"), remainingDuration);
  };
  if (document.readyState === "complete") {
    dismissLoader();
  } else {
    window.addEventListener("load", dismissLoader, { once: true });
  }
}

let menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (navigation && !navigation.id) {
  navigation.id = "primary-navigation";
}

if (navigation && !menuToggle) {
  const header = navigation.closest(".site-header");
  if (header) {
    menuToggle = document.createElement("button");
    menuToggle.className = "menu-toggle";
    menuToggle.type = "button";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", navigation.id);
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.innerHTML = "<span></span><span></span>";
    header.insertBefore(menuToggle, navigation);
  }
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

const mainContent = document.querySelector("main");
if (mainContent && !document.querySelector("#contact")) {
  mainContent.insertAdjacentHTML("beforeend", `
    <section class="contact-section" id="contact">
      <div class="contact-orb contact-orb-one" aria-hidden="true"></div>
      <div class="contact-orb contact-orb-two" aria-hidden="true"></div>
      <div class="contact-grid reveal">
        <div class="contact-intro">
          <p class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> YOUR NEXT STEP STARTS HERE</p>
          <h2>Let’s make your<br /><span>digital world safer.</span></h2>
          <p class="contact-lead">Reach out through the channel that works best for you. Every request is handled in confidence by our professional team.</p>
        <div class="contact-options" aria-label="Contact White Hat Expert">
          <a class="contact-method" href="mailto:Whitehat244@gmail.com">
            <span class="contact-method-icon icon-email" aria-hidden="true">@</span>
            <span class="contact-method-copy"><strong>Gmail</strong><small>Email us</small></span>
          </a>
          <a class="contact-method" href="tel:+12562412838">
            <span class="contact-method-icon icon-phone" aria-hidden="true">☎</span>
            <span class="contact-method-copy"><strong>Call</strong><small>Call us</small></span>
          </a>
          <a class="contact-method" href="sms:+17273587742">
            <span class="contact-method-icon icon-whatsapp" aria-hidden="true">SMS</span>
            <span class="contact-method-copy"><strong>Text</strong><small>Text us</small></span>
          </a>
          <a class="contact-method" href="https://signal.me/#p/+17273587742" target="_blank" rel="noopener noreferrer">
            <span class="contact-method-icon icon-signal" aria-hidden="true">S</span>
            <span class="contact-method-copy"><strong>Signal</strong><small>Message us on Signal</small></span>
          </a>
          <a class="contact-method" href="https://t.me/Whitehat_244" target="_blank" rel="noopener noreferrer">
            <span class="contact-method-icon icon-telegram" aria-hidden="true">TG</span>
            <span class="contact-method-copy"><strong>Telegram</strong><small>Message us on Telegram</small></span>
          </a>
        </div>
          <p class="contact-safety-note"><span class="safety-icon" aria-hidden="true">✓</span> We provide spying and recovery services within legal boundaries.</p>
        </div>

        <form class="request-form" id="request-form">
          <div class="request-form-heading">
            <span class="request-form-icon" aria-hidden="true">✉</span>
            <div>
              <h3>Request a consultation</h3>
              <p>Select the lawful support you’re looking for and we’ll prepare an email draft.</p>
            </div>
          </div>
          <div class="form-row">
            <label>
              <span>Your name</span>
              <input type="text" name="name" autocomplete="name" placeholder="Full name" required />
            </label>
            <label>
              <span>Email address</span>
              <input type="email" name="email" autocomplete="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label class="request-service">
            <span>Service requested</span>
            <select name="service" required>
              <option value="" selected disabled>Choose a service</option>
              <option>Recover a social media account I own</option>
              <option>Cryptocurrency or digital asset recovery</option>
              <option>Support with blackmail or sextortion</option>
              <option>Check my own device or vehicle for unwanted tracking</option>
              <option>General digital safety guidance</option>
            </select>
          </label>
          <label class="request-message">
            <span>How can we help?</span>
            <textarea name="message" rows="4" maxlength="1000" placeholder="Briefly describe your concern." required></textarea>
          </label>
          <button type="submit" class="button button-primary request-submit">Continue in email <span aria-hidden="true">↗</span></button>
          <p class="request-privacy">This opens a prefilled draft in your email app; the website does not send or store it. Never include passwords, recovery phrases, verification codes, or other sensitive ID details.</p>
          <p class="request-feedback" id="request-feedback" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `);
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();

const requestForm = document.querySelector("#request-form");
if (requestForm) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const subject = `White Hat Expert consultation: ${formData.get("service")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Reply email: ${formData.get("email")}`,
      `Service requested: ${formData.get("service")}`,
      "",
      `Message: ${formData.get("message")}`,
    ].join("\n");
    const mailto = `mailto:Whitehat244@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const feedback = document.querySelector("#request-feedback");
    if (feedback) {
      feedback.textContent =
        "Your email app should open with a draft. Review it and press Send there; this website does not send or store your request.";
    }
    window.location.href = mailto;
  });
}

const imageModal = document.querySelector("#imageModal");
const imageModalImg = document.querySelector("#imageModalImg");
const imageModalClose = document.querySelector("#imageModalClose");
const imageModalPrev = document.querySelector("#imageModalPrev");
const imageModalNext = document.querySelector("#imageModalNext");
const imageModalCaption = document.querySelector("#imageModalCaption");

const zoomableImages = document.querySelectorAll(".zoomable");
let currentIndex = 0;
const imageSources = Array.from(zoomableImages).map(img => img.src);

if (imageModal && imageModalImg && imageModalClose && imageModalPrev && imageModalNext) {
  const openModal = (index) => {
    currentIndex = index;
    imageModalImg.src = imageSources[currentIndex];
    imageModalCaption.textContent = zoomableImages[currentIndex].alt;
    imageModal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    imageModal.classList.remove("open");
    document.body.style.overflow = "";
  };

  const showPrev = () => {
    currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
    imageModalImg.src = imageSources[currentIndex];
    imageModalCaption.textContent = zoomableImages[currentIndex].alt;
  };

  const showNext = () => {
    currentIndex = (currentIndex + 1) % imageSources.length;
    imageModalImg.src = imageSources[currentIndex];
    imageModalCaption.textContent = zoomableImages[currentIndex].alt;
  };

  zoomableImages.forEach((img, index) => {
    img.addEventListener("click", () => openModal(index));
  });

  imageModalClose.addEventListener("click", closeModal);
  imageModalPrev.addEventListener("click", showPrev);
  imageModalNext.addEventListener("click", showNext);

  imageModal.addEventListener("click", (e) => {
    if (e.target === imageModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!imageModal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
}
