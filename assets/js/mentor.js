(function () {
  "use strict";

  var carousel = document.querySelector(".mentor-carousel");
  if (!carousel) return;

  var slides = Array.prototype.slice.call(carousel.querySelectorAll(".mentor-slide"));
  var dots = Array.prototype.slice.call(carousel.querySelectorAll(".mentor-dot"));
  var prev = carousel.querySelector(".mentor-arrow.prev");
  var next = carousel.querySelector(".mentor-arrow.next");
  var current = 0;
  var timer = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touchStartX = 0;

  function loadSlide(index) {
    var slide = slides[index];
    if (!slide || slide.getAttribute("src")) return;
    var src = slide.getAttribute("data-src");
    if (src) slide.setAttribute("src", src);
  }

  function show(index) {
    current = (index + slides.length) % slides.length;
    loadSlide(current);
    loadSlide((current + 1) % slides.length);

    slides.forEach(function (slide, slideIndex) {
      slide.classList.toggle("is-active", slideIndex === current);
    });

    dots.forEach(function (dot, dotIndex) {
      var active = dotIndex === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function goNext() {
    show(current + 1);
  }

  function goPrev() {
    show(current - 1);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (reduceMotion) return;
    timer = setInterval(goNext, 5200);
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      show(index);
      start();
    });
  });

  if (prev) {
    prev.addEventListener("click", function () {
      goPrev();
      start();
    });
  }

  if (next) {
    next.addEventListener("click", function () {
      goNext();
      start();
    });
  }

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);

  carousel.addEventListener("touchstart", function (event) {
    touchStartX = event.touches[0].clientX;
    stop();
  }, { passive: true });

  carousel.addEventListener("touchend", function (event) {
    var delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    start();
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  show(0);
  start();
})();
