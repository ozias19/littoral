/* Shared interactions: mobile menu and manual sliders. */
(function () {
  "use strict";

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

  /* ---------------------------------------------------------- Hero slider */
  var hero = document.querySelector("[data-slider]");

  if (hero) {
    var heroSlides = Array.prototype.slice.call(hero.querySelectorAll("[data-slide]"));
    var heroDots = Array.prototype.slice.call(hero.querySelectorAll("[data-slider-to]"));
    var heroCount = hero.querySelector("[data-slider-count]");
    var atmosphere = hero.querySelector("[data-atmosphere]");
    var heroIndex = 0;
    var touchStart = null;

    var showHero = function (nextIndex) {
      heroIndex = ((nextIndex % heroSlides.length) + heroSlides.length) % heroSlides.length;

      heroSlides.forEach(function (slide, index) {
        slide.hidden = index !== heroIndex;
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

    hero.querySelectorAll("[data-slider-prev]").forEach(function (button) {
      button.addEventListener("click", function () {
        showHero(heroIndex - 1);
      });
    });
    hero.querySelectorAll("[data-slider-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        showHero(heroIndex + 1);
      });
    });
    heroDots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        showHero(Number(dot.getAttribute("data-slider-to")));
      });
    });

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
          showHero(end < touchStart ? heroIndex + 1 : heroIndex - 1);
        }
        touchStart = null;
      },
      { passive: true },
    );

    showHero(0);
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
        card.hidden = index !== cardIndex;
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
})();
