(function () {
  "use strict";

  if (typeof layui === "undefined") return;

  layui.use("carousel", function () {
    layui.carousel.render({
      elem: "#mainCarousel",
      width: "100%",
      height: "345px",
      arrow: "always"
    });
  });
})();
