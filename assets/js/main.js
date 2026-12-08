(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 顶部导航滚动状态 ---------- */

  var nav = document.getElementById("nav");

  function updateNav() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 30);
  }

  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  /* ---------- 首屏背景轮播 ---------- */

  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dotsRoot = document.getElementById("slideDots");
  var slideIndex = 0;
  var slideTimer = null;
  var SLIDE_INTERVAL = 6500;

  if (slides.length > 1 && dotsRoot) {
    var dots = [];

    slides.forEach(function (_, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "切换到第 " + (index + 1) + " 张背景");
      dot.addEventListener("click", function () {
        showSlide(index);
        restartSlideshow();
      });
      dotsRoot.appendChild(dot);
      dots.push(dot);
    });

    function showSlide(nextIndex) {
      slideIndex = (nextIndex + slides.length) % slides.length;

      slides.forEach(function (slide, index) {
        slide.classList.toggle("is-active", index === slideIndex);
      });

      dots.forEach(function (dot, index) {
        var isActive = index === slideIndex;
        dot.classList.toggle("is-active", isActive);
        if (isActive) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    function stopSlideshow() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    function restartSlideshow() {
      stopSlideshow();
      if (reduceMotion) return;
      slideTimer = setInterval(function () {
        showSlide(slideIndex + 1);
      }, SLIDE_INTERVAL);
    }

    showSlide(0);
    restartSlideshow();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopSlideshow();
      } else {
        restartSlideshow();
      }
    });
  }

  /* ---------- 滚动入场动画 ---------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -48px 0px" }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- 提示条 ---------- */

  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-show");
    }, 2800);
  }

  /* ---------- 关卡点击 ---------- */

  var levelCards = Array.prototype.slice.call(document.querySelectorAll(".level-card"));

  levelCards.forEach(function (card) {
    if (card.tagName === "A") return;

    function activate() {
      var level = card.getAttribute("data-level") || "未知关卡";
      showToast("「" + level + "」关卡正在施工中，敬请期待。");
    }

    card.addEventListener("click", activate);
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });

  /* ---------- 随机一关 ---------- */

  var randomButton = document.getElementById("randomLevelBtn");
  var roastByLevel = {
    "校园跑": "随机一关：校园跑。先别跑，小程序可能先崩。",
    "抢导师交流": "随机一关：抢导师交流。你已击败 0 名对手。",
    "选课系统": "随机一关：选课系统。排在你前面的人数：所有人。",
    "食堂高峰": "随机一关：食堂高峰。最后一份饭刚刚打完。"
  };

  if (randomButton && levelCards.length) {
    randomButton.addEventListener("click", function () {
      var index = Math.floor(Math.random() * levelCards.length);
      var card = levelCards[index];
      var level = card.getAttribute("data-level") || "未知关卡";

      card.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "center"
      });

      card.classList.remove("is-highlight");
      void card.offsetWidth;
      card.classList.add("is-highlight");

      setTimeout(function () {
        card.classList.remove("is-highlight");
      }, 1200);

      showToast(roastByLevel[level] || "随机一关：" + level + "。");
    });
  }
})();
