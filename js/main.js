/* Shared interactions: mobile menu, sliders and entrance motion. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------ Mobile menu */
  var menuToggle = document.querySelector(".menu-toggle");
  var mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    var setMenu = function (open) {
      mainNav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      menuToggle.textContent = open ? "×" : "☰";
    };

    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  /* --------------------------------------------------------------- Helpers */
  var formatCount = function (index, total) {
    return String(index + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  };

  var replayAnimation = function (element) {
    if (reduceMotion.matches) return;
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  };

  /* ---------------------------------------------------------- Hero slider */
  var hero = document.querySelector("[data-slider]");

  if (hero) {
    var heroSlides = Array.prototype.slice.call(hero.querySelectorAll("[data-slide]"));
    var heroDots = Array.prototype.slice.call(hero.querySelectorAll("[data-slider-to]"));
    var heroCount = hero.querySelector("[data-slider-count]");
    var heroPlay = hero.querySelector("[data-slider-play]");
    var atmosphere = hero.querySelector("[data-atmosphere]");
    var heroIndex = 0;
    var heroPlaying = false;
    var heroTimer = null;
    var autoplay = hero.getAttribute("data-autoplay") === "true";
    var touchStart = null;

    var showHero = function (nextIndex) {
      heroIndex = ((nextIndex % heroSlides.length) + heroSlides.length) % heroSlides.length;

      heroSlides.forEach(function (slide, index) {
        var active = index === heroIndex;
        slide.hidden = !active;
        if (active) replayAnimation(slide);
      });

      heroDots.forEach(function (dot, index) {
        dot.setAttribute("aria-current", String(index === heroIndex));
      });

      if (heroCount) heroCount.textContent = formatCount(heroIndex, heroSlides.length);
      if (atmosphere) {
        atmosphere.classList.remove("slider-atmosphere-0", "slider-atmosphere-1", "slider-atmosphere-2");
        atmosphere.classList.add("slider-atmosphere-" + heroIndex);
      }
    };

    var updateHeroPlayButton = function () {
      if (!heroPlay) return;
      heroPlay.textContent = heroPlaying ? "Mettre en pause" : "Reprendre le défilement";
    };

    var stopHero = function () {
      heroPlaying = false;
      updateHeroPlayButton();
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
    };

    var startHero = function () {
      if (!autoplay || heroSlides.length < 2 || reduceMotion.matches) return;
      heroPlaying = true;
      updateHeroPlayButton();
      if (heroTimer) window.clearInterval(heroTimer);
      heroTimer = window.setInterval(function () {
        if (!document.hidden) showHero(heroIndex + 1);
      }, 7000);
    };

    var goToHero = function (index, manual) {
      if (manual) stopHero();
      showHero(index);
    };

    hero.querySelectorAll("[data-slider-prev]").forEach(function (button) {
      button.addEventListener("click", function () {
        goToHero(heroIndex - 1, true);
      });
    });
    hero.querySelectorAll("[data-slider-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        goToHero(heroIndex + 1, true);
      });
    });
    heroDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        goToHero(Number(dot.getAttribute("data-slider-to")), true);
      });
    });
    if (heroPlay) {
      heroPlay.addEventListener("click", function () {
        if (heroPlaying) stopHero();
        else startHero();
      });
    }

    hero.addEventListener(
      "touchstart",
      function (event) {
        touchStart = event.touches[0] ? event.touches[0].clientX : null;
      },
      { passive: true },
    );
    hero.addEventListener(
      "touchend",
      function (event) {
        var end = event.changedTouches[0] ? event.changedTouches[0].clientX : null;
        if (touchStart !== null && end !== null && Math.abs(end - touchStart) > 50) {
          goToHero(end < touchStart ? heroIndex + 1 : heroIndex - 1, true);
        }
        touchStart = null;
      },
      { passive: true },
    );

    var stopHeroOnMotionChange = function () {
      if (reduceMotion.matches) stopHero();
      else if (autoplay) startHero();
    };
    reduceMotion.addEventListener("change", stopHeroOnMotionChange);

    showHero(0);
    startHero();

    if (heroPlay) updateHeroPlayButton();
    else if (!autoplay) stopHero();
  }

  /* ------------------------------------------------------ Accommodation cards */
  var cardSlider = document.querySelector("[data-card-slider]");

  if (cardSlider) {
    var cards = Array.prototype.slice.call(cardSlider.querySelectorAll("[data-slide]"));
    var cardCount = cardSlider.querySelector("[data-card-count]");
    var cardIndex = 0;

    var showCard = function (nextIndex) {
      cardIndex = ((nextIndex % cards.length) + cards.length) % cards.length;
      cards.forEach(function (card, index) {
        var active = index === cardIndex;
        card.hidden = !active;
        if (active) replayAnimation(card);
      });
      if (cardCount) cardCount.textContent = formatCount(cardIndex, cards.length);
    };

    cardSlider.querySelectorAll("[data-card-prev]").forEach(function (button) {
      button.addEventListener("click", function () {
        showCard(cardIndex - 1);
      });
    });
    cardSlider.querySelectorAll("[data-card-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        showCard(cardIndex + 1);
      });
    });

    showCard(0);
  }

  /* --------------------------------------------------------- Entrance motion */
  var animations = new Set();
  var observer = null;

  var entrance = function (element, delay, distance) {
    if (reduceMotion.matches) return;
    var dynamic = element.matches("h1, .stay-card, .gallery-item, .offer-card, .pleasure-card, .accommodation-card");
    var heading = element.matches("h1");
    var animation = element.animate(
      [
        {
          opacity: 0,
          translate: "0 " + (dynamic ? 48 : distance || 24) + "px",
          scale: dynamic ? "0.96" : "1",
          clipPath: heading ? "inset(0 0 100% 0)" : "inset(0)",
        },
        { opacity: 1, translate: "0 0", scale: "1", clipPath: "inset(0)" },
      ],
      {
        duration: dynamic ? 1100 : 850,
        delay: delay || 0,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      },
    );
    animations.add(animation);
    animation.onfinish = function () {
      animations.delete(animation);
    };
  };

  var startMotion = function () {
    requestAnimationFrame(function () {
      if (reduceMotion.matches) return;

      document
        .querySelectorAll(".hero-content > *, .page-hero > div > *")
        .forEach(function (element, index) {
          entrance(element, index * 110, 20);
        });

      if (!("IntersectionObserver" in window)) return;

      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var siblings = Array.prototype.slice.call(entry.target.parentElement ? entry.target.parentElement.children : []);
            var index = siblings.indexOf(entry.target);
            entrance(entry.target, Math.min(Math.max(index, 0), 3) * 70);
            if (observer) observer.unobserve(entry.target);
          });
        },
        { threshold: 0.08 },
      );

      document
        .querySelectorAll(
          ".intro > *, .experience-band > *, .section-heading, .stay-card, .manager-section > *, .coast-content, .gallery-section > .section-heading, .gallery-item, .gallery-note > *, .offers-section > .section-heading, .offer-card, .pleasure-card, .accommodation-card, .services-section h2, .service-grid > *, .offer-cta > *, .contact-layout > *, .footer-main > *",
        )
        .forEach(function (element) {
          if (observer) observer.observe(element);
        });
    });
  };

  var stopMotion = function () {
    if (!reduceMotion.matches) return;
    if (observer) observer.disconnect();
    animations.forEach(function (animation) {
      animation.cancel();
    });
    animations.clear();
  };

  reduceMotion.addEventListener("change", stopMotion);
  startMotion();
})();
