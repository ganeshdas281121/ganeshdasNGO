// Sticky navbar & smooth fade-in for page sections
document.addEventListener("DOMContentLoaded", function () {
  // Mobile hamburger menu toggling
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.querySelector(".nav-links");
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Fade-in effect for sections on scroll
  const faders = document.querySelectorAll(".fade-in");
  const fadeOptions = {
    threshold: 0.2,
  };
  const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, fadeOptions);
  faders.forEach((fader) => {
    appearOnScroll.observe(fader);
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        // Mobile: close nav menu on selection
        navLinks.classList.remove("active");
      }
    });
  });

  // Animated counters in Projects section
  function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    let current = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 24));
    function update() {
      if (current < target) {
        current += step;
        if (current > target) current = target;
        counter.innerText = current;
        setTimeout(update, 24);
      } else {
        counter.innerText = target;
      }
    }
    update();
  }
  const counterElements = document.querySelectorAll(".counter");
  let countersStarted = false;
  window.addEventListener("scroll", () => {
    const projectsSection = document.getElementById("projects");
    const rect = projectsSection.getBoundingClientRect();
    if (!countersStarted && rect.top <= window.innerHeight - 100) {
      counterElements.forEach(animateCounter);
      countersStarted = true;
    }
  });

  // Donation UI: preset and custom amount selection
  const donationForm = document.getElementById("donation-form");
  const customAmountInput = document.getElementById("custom-amount");
  const presetButtons = document.querySelectorAll(".donate-btn");
  let selectedAmount = null;
  let isCustom = false;
  presetButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      presetButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (btn.dataset.amount === "other") {
        isCustom = true;
        customAmountInput.style.display = "block";
        customAmountInput.focus();
      } else {
        isCustom = false;
        selectedAmount = btn.dataset.amount;
        customAmountInput.style.display = "none";
      }
    });
  });

  // Donation form validation
  donationForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const message = document.getElementById("donation-message");
    let amount;
    if (isCustom) {
      amount = customAmountInput.value.trim();
      if (!amount || isNaN(amount) || +amount < 1) {
        message.innerText = "Please enter a valid custom amount.";
        return;
      }
    } else {
      amount = selectedAmount;
      if (!amount) {
        message.innerText = "Please select an amount to donate.";
        return;
      }
    }
    message.style.color = "#009444";
    message.innerText = `Thank you for your donation of ₹${amount}!`;
    donationForm.reset();
    presetButtons.forEach((b) => b.classList.remove("active"));
    customAmountInput.style.display = "none";
    selectedAmount = null;
  });

  // Contact form validation
  const contactForm = document.getElementById("contact-form");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const messageField = contactForm.message.value.trim();
    const message = document.getElementById("contact-message");
    // Simple validation
    if (!name || !email || !messageField) {
      message.innerText = "Please fill all fields.";
      return;
    }
    // Basic email regex
    const EMAIL_RE = /^[\w-\.]+@[\w-\.]+\.[a-zA-Z]{2,}$/;
    if (!EMAIL_RE.test(email)) {
      message.innerText = "Please enter a valid email address.";
      return;
    }
    message.style.color = "#009444";
    message.innerText =
      "Thank you for reaching out! We'll get back to you soon.";
    contactForm.reset();
  });
});
