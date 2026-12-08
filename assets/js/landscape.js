(function () {
  "use strict";

  var DESIGN_WIDTH = 1200;
  var MOBILE_MAX = 900;
  var isTop = window.self === window.top;

  function isMobile() {
    return window.innerWidth <= MOBILE_MAX;
  }

  /* 在桌面画布 iframe 内：只同步地址和标题，不再嵌套 */
  if (!isTop) {
    function sync() {
      try {
        parent.postMessage({
          type: "seu-landscape:sync",
          url: location.href,
          title: document.title
        }, "*");
      } catch (error) {
        /* 忽略跨域或父页面不可访问 */
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", sync);
    } else {
      sync();
    }
    window.addEventListener("load", sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return;
  }

  if (isMobile()) {
    document.documentElement.classList.add("landscape-pending");
  }

  var shell = null;
  var frame = null;
  var hidden = [];

  function build() {
    if (!isMobile()) {
      destroy();
      document.documentElement.classList.remove("landscape-pending");
      return;
    }

    if (shell) {
      layout();
      return;
    }

    hidden = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.tagName === "SCRIPT") return;
      hidden.push({ el: el, display: el.style.display });
      el.style.display = "none";
    });

    shell = document.createElement("div");
    shell.id = "landscape-shell";

    frame = document.createElement("iframe");
    frame.id = "landscape-frame";
    frame.title = "横屏模式";
    frame.src = location.href;

    shell.appendChild(frame);
    document.body.appendChild(shell);
    document.documentElement.classList.remove("landscape-pending");
    document.documentElement.classList.add("landscape-active");
    layout();
  }

  function layout() {
    if (!shell || !frame) return;

    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var portrait = vh > vw;
    var canvasW = portrait ? vh : vw;
    var canvasH = portrait ? vw : vh;
    var scale = canvasW / DESIGN_WIDTH;
    var frameH = canvasH / scale;

    shell.style.width = canvasW + "px";
    shell.style.height = canvasH + "px";
    shell.style.transform = portrait
      ? "rotate(90deg) translateY(-100%)"
      : "none";

    frame.style.width = DESIGN_WIDTH + "px";
    frame.style.height = frameH + "px";
    frame.style.transform = "scale(" + scale + ")";
  }

  function destroy() {
    if (shell) {
      shell.remove();
      shell = null;
      frame = null;
    }

    hidden.forEach(function (item) {
      if (item.el && item.el.style) {
        item.el.style.display = item.display || "";
      }
    });
    hidden = [];
    document.documentElement.classList.remove("landscape-active");
  }

  window.addEventListener("message", function (event) {
    if (!frame || event.source !== frame.contentWindow) return;
    var data = event.data;
    if (!data || data.type !== "seu-landscape:sync") return;

    try {
      history.replaceState(null, "", data.url);
    } catch (error) {
      /* 忽略无法替换地址的情况 */
    }
    if (data.title) document.title = data.title;
  });

  var resizeTimer = null;
  function onResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (isMobile()) {
        if (shell) {
          layout();
        } else {
          build();
        }
      } else {
        destroy();
        document.documentElement.classList.remove("landscape-pending");
      }
    }, 150);
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", function () {
    setTimeout(onResize, 200);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }

  setTimeout(function () {
    if (!document.getElementById("landscape-shell")) {
      document.documentElement.classList.remove("landscape-pending");
    }
  }, 3000);
})();
