/* ============================================
   CLEANIFY.CZ — Main JavaScript
   ============================================ */

(function () {
  "use strict";

  // === YEAR IN FOOTER ===
  const yearEl = document.getElementById("rok");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // === SCROLL ARROW ===
  const scrollArrow = document.getElementById("scroll-arrow");
  if (scrollArrow) {
    window.addEventListener("scroll", function () {
      scrollArrow.classList.toggle("hidden", window.scrollY > 100);
    }, { passive: true });
  }

  // === NAVBAR SCROLL EFFECT ===
  const topbar = document.getElementById("topbar");
  if (topbar) {
    window.addEventListener("scroll", function () {
      topbar.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
  }

  // === MOBILE MENU TOGGLE ===
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("active");
      document.body.classList.toggle("no-scroll");
    });

    // Close menu on link click
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.classList.remove("no-scroll");
      });
    });
  }

  // === SCROLL REVEAL (replaces AOS) ===
  const revealElements = document.querySelectorAll(".reveal, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale");
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach(function (el) {
      // Immediately reveal elements already in viewport on page load
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // === REVIEWS CAROUSEL ===
  const reviewSlides = document.querySelectorAll(".carousel-slide");
  if (reviewSlides.length > 1) {
    let currentReview = 0;
    function showNextReview() {
      reviewSlides[currentReview].classList.remove("active");
      currentReview = (currentReview + 1) % reviewSlides.length;
      reviewSlides[currentReview].classList.add("active");
    }
    setInterval(showNextReview, 5000);
  }



  // === COUNT-UP ANIMATION ===
  var countups = document.querySelectorAll(".countup");
  if (countups.length > 0) {
    var countupObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var endValue = parseFloat(el.getAttribute("data-count"));
            var duration = 1500;
            var startTime = null;

            function animateCount(timestamp) {
              if (!startTime) startTime = timestamp;
              var progress = timestamp - startTime;
              var current = Math.min(endValue * (progress / duration), endValue);
              el.textContent = endValue % 1 === 0
                ? Math.floor(current)
                : current.toFixed(1);
              if (progress < duration) {
                requestAnimationFrame(animateCount);
              } else {
                el.textContent = endValue % 1 === 0
                  ? endValue
                  : endValue.toFixed(1);
              }
            }

            requestAnimationFrame(animateCount);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.6 }
    );

    countups.forEach(function (el) {
      countupObserver.observe(el);
    });
  }

  // === PROGRESS BARS ===
  var fills = document.querySelectorAll(".progress-fill");
  if (fills.length > 0) {
    var progressObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var fill = entry.target;
            var percent = fill.getAttribute("data-percent");
            fill.style.width = percent + "%";
            progressObserver.unobserve(fill);
          }
        });
      },
      { threshold: 0.5 }
    );

    fills.forEach(function (fill) {
      progressObserver.observe(fill);
    });
  }

  // === Form Package Selection Integration ===
  const packageButtons = document.querySelectorAll('.pricing-card .price-btn');
  const packageRadios = document.querySelectorAll('.package-options input[type="radio"]');

  packageButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      // Find the package name from the closest pricing card's h3
      const card = btn.closest('.pricing-card');
      if (card) {
        const packageName = card.querySelector('h3').textContent.trim();

        // Find and check the matching radio button in the form
        packageRadios.forEach(radio => {
          if (radio.value === packageName) {
            radio.checked = true;
          }
        });
      }
    });
  });

  // === CONTACT FORM AJAX ===
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  if (form && formStatus && submitBtn) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(form);
      var xhr = new XMLHttpRequest();
      xhr.open(form.method, form.action);
      xhr.setRequestHeader("Accept", "application/json");

      xhr.onreadystatechange = function () {
        if (xhr.readyState !== XMLHttpRequest.DONE) return;

        if (xhr.status === 200) {
          form.reset();
          formStatus.textContent = "Děkujeme za zprávu! Ozveme se co nejdříve.";
          formStatus.classList.remove("hidden");
          submitBtn.textContent = "Odesláno!";
          submitBtn.disabled = true;

          setTimeout(function () {
            formStatus.classList.add("hidden");
            submitBtn.textContent = "Odeslat";
            submitBtn.disabled = false;
          }, 5000);
        } else {
          formStatus.textContent = "Něco se nepovedlo. Zkuste to znovu.";
          formStatus.classList.remove("hidden");
        }
      };

      xhr.send(data);
    });
  }

  // === FORM TIMER COUNTDOWN ===
  var countdownStarted = false;
  var timerValue = 30;
  var timerEl = document.getElementById("timer");
  var formTimerHeading = document.getElementById("form-timer-heading");
  var formInputs = document.querySelectorAll("#formular input, #formular textarea");
  var timerInterval;

  function startCountdown() {
    if (countdownStarted) return;
    countdownStarted = true;
    if (timerEl) timerEl.classList.add("active");

    timerInterval = setInterval(function () {
      timerValue--;
      if (timerEl) timerEl.textContent = timerValue;
      if (timerValue <= 0) {
        clearInterval(timerInterval);
        if (formTimerHeading) {
          formTimerHeading.innerHTML = 'U nás si objednáte úklid <br><span style="color: var(--brand);">mrknutím oka</span>';
        }
      }
    }, 1000);
  }

  formInputs.forEach(function (input) {
    input.addEventListener("input", startCountdown);
  });


  // === FAQ ACCORDION ===
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const question = item.querySelector(".faq-question");
    if (question) {
      question.addEventListener("click", function () {
        const isActive = item.classList.contains("active");

        // Close all others
        faqItems.forEach(function (faq) {
          faq.classList.remove("active");
          const answer = faq.querySelector(".faq-answer");
          if (answer) answer.style.maxHeight = null;
        });

        // Toggle current
        if (!isActive) {
          item.classList.add("active");
          const answer = item.querySelector(".faq-answer");
          if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    }
  });

  // === BLOG SWIPER ===
  new Swiper('.blog-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 24,
      }
    }
  });

})();