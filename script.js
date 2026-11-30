document.addEventListener("DOMContentLoaded", function () {
  // Sticky Navbar shadow on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 20) {
      navbar.classList.add("sticky");
    } else {
      navbar.classList.remove("sticky");
    }
  });

  // Mobile Menu Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link, .resume-btn");

  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.querySelector("i").classList.toggle("bx-menu");
    navToggle.querySelector("i").classList.toggle("bx-x");
  });

  // Close mobile menu when any link or resume button is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        navToggle.querySelector("i").classList.remove("bx-x");
        navToggle.querySelector("i").classList.add("bx-menu");
      }
    });
  });

  // Smooth Scrolling for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Active Navbar Link ScrollSpy
  const sections = document.querySelectorAll("section[id], header[id]");
  function scrollActive() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");
      const navItem = document.querySelector(
        `.nav-menu a[href="#${sectionId}"]`
      );

      if (navItem) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          navItem.classList.add("active");
        } else {
          navItem.classList.remove("active");
        }
      }
    });
  }
  window.addEventListener("scroll", scrollActive);
  scrollActive();

  // Typed Text Effect for Hero Section
  const typedTextSpan = document.querySelector(".typed-text");
  const textArray = [
    "React.js & Next.js",
    "TypeScript & Node.js",
    "Express.js & MongoDB",
    "Firebase & Tailwind CSS",
    "Full-Stack SaaS Applications",
  ];
  const typingDelay = 100;
  const erasingDelay = 50;
  const newTextDelay = 2000; // Delay between current and next text
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (!typedTextSpan) return;
    if (charIndex < textArray[textArrayIndex].length) {
      if (!typedTextSpan.classList.contains("typing"))
        typedTextSpan.classList.add("typing");
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingDelay);
    } else {
      typedTextSpan.classList.remove("typing");
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (!typedTextSpan) return;
    if (charIndex > 0) {
      if (!typedTextSpan.classList.contains("typing"))
        typedTextSpan.classList.add("typing");
      typedTextSpan.textContent = textArray[textArrayIndex].substring(
        0,
        charIndex - 1
      );
      charIndex--;
      setTimeout(erase, erasingDelay);
    } else {
      typedTextSpan.classList.remove("typing");
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingDelay + 1100);
    }
  }

  if (typedTextSpan && textArray.length) setTimeout(type, newTextDelay + 250);

  // Project Category Filter (if filter buttons are present)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          if (filterValue === "all" || categories.includes(filterValue)) {
            card.classList.remove("filter-hidden");
          } else {
            card.classList.add("filter-hidden");
          }
        });
      });
    });
  }

  // Floating Back to Top Button
  const backToTopBtn = document.getElementById("back-to-top");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Copy Email to Clipboard
  const copyEmailItem = document.getElementById("copy-email-item");
  const copyHintText = document.getElementById("copy-hint-text");
  if (copyEmailItem && copyHintText) {
    copyEmailItem.addEventListener("click", function (e) {
      e.preventDefault();
      const email = "Kokatevrushali52@gmail.com";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          copyHintText.innerHTML = "<i class='bx bx-check'></i> Copied to clipboard!";
          copyHintText.classList.add("copied");
          setTimeout(() => {
            copyHintText.innerHTML = "<i class='bx bx-copy'></i> Click to copy";
            copyHintText.classList.remove("copied");
          }, 2500);
        });
      }
    });
  }

  // AJAX Contact Form Submission (no redirect)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const formSubmitBtn = document.getElementById("form-submit-btn");

  if (contactForm && formStatus && formSubmitBtn) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      formSubmitBtn.disabled = true;
      formSubmitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Sending...";
      formStatus.style.display = "none";

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: {
            Accept: "application/json",
          },
        });

        if (response.ok) {
          formStatus.innerHTML = "✓ Thank you! Your message has been sent successfully. Vrushali will get back to you shortly.";
          formStatus.className = "form-status success";
          formStatus.style.display = "block";
          contactForm.reset();
        } else {
          formStatus.innerHTML = "Oops! Could not send message. Please email directly at Kokatevrushali52@gmail.com or chat on WhatsApp.";
          formStatus.className = "form-status error";
          formStatus.style.display = "block";
        }
      } catch (err) {
        formStatus.innerHTML = "Network connection issue. Please email directly at Kokatevrushali52@gmail.com or chat on WhatsApp.";
        formStatus.className = "form-status error";
        formStatus.style.display = "block";
      } finally {
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = "Send Message";
      }
    });
  }

  // ScrollReveal Animations (Smooth entrance without repeating jitter)
  if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
      distance: "40px",
      duration: 1200,
      delay: 150,
      reset: false,
    });

    sr.reveal(
      ".hero-text h3, .hero-text h1, .hero-text h5, .hero-text p, .social-links, .hero-btns",
      { origin: "left", interval: 90 }
    );
    sr.reveal(".hero-image img", { origin: "right", delay: 250 });

    sr.reveal(".section-title", { origin: "top" });
    sr.reveal(".section-subtitle", { origin: "top", delay: 80 });

    sr.reveal(".about-image", { origin: "left" });
    sr.reveal(
      ".about-text h3, .about-text h2, .about-text p, .about-actions",
      { origin: "right", interval: 90 }
    );
    sr.reveal(".stat-card", { origin: "bottom", interval: 80 });

    sr.reveal(".experience-card", { origin: "bottom", interval: 120 });
    sr.reveal(".skill-card", { origin: "bottom", interval: 100 });
    sr.reveal(".project-filter-tabs", { origin: "top", delay: 80 });
    sr.reveal(".project-card", { origin: "bottom", interval: 100 });
    sr.reveal(".card", { origin: "bottom", interval: 100 });
    sr.reveal(".hire-status-badge", { origin: "top", delay: 80 });
    sr.reveal(".contact-item", { origin: "bottom", interval: 80 });
    sr.reveal(".contact-form-container", { origin: "bottom", delay: 150 });
  }
});
