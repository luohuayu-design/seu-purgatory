(function () {
  "use strict";

  var MOBILE_MAX = 900;
  var tip = null;

  function isMobile() {
    return window.innerWidth <= MOBILE_MAX;
  }

  function isPortrait() {
    return window.innerHeight > window.innerWidth;
  }

  function ensureTip() {
    if (tip) return tip;

    tip = document.createElement("div");
    tip.id = "rotate-tip";
    tip.innerHTML =
      '<div class="rotate-phone" aria-hidden="true"></div>' +
      "<h2>请横屏使用</h2>" +
      "<p>将手机横过来，自动进入电脑端布局</p>";
    document.body.appendChild(tip);
    return tip;
  }

  function update() {
    var needRotate = isMobile() && isPortrait();

    if (needRotate) {
      ensureTip();
      tip.hidden = false;
      document.documentElement.classList.add("rotate-locked");
    } else {
      if (tip) tip.hidden = true;
      document.documentElement.classList.remove("rotate-locked");
    }

    document.documentElement.classList.remove("rotate-pending");
  }

  if (isMobile() && isPortrait()) {
    document.documentElement.classList.add("rotate-pending");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", update);
  } else {
    update();
  }

  window.addEventListener("resize", update);
  window.addEventListener("orientationchange", function () {
    setTimeout(update, 200);
  });

  setTimeout(function () {
    if (!document.getElementById("rotate-tip")) {
      document.documentElement.classList.remove("rotate-pending");
    }
  }, 3000);
})();
