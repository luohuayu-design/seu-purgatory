(function () {
  "use strict";

  var layers = Array.prototype.slice.call(document.querySelectorAll(".stage-layer"));
  var sceneCards = Array.prototype.slice.call(document.querySelectorAll(".scene-card"));
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-show");
    }, 2200);
  }

  function setScene(index) {
    if (index < 0 || index >= layers.length) return;

    layers.forEach(function (layer, layerIndex) {
      layer.classList.toggle("is-active", layerIndex === index);
    });

    sceneCards.forEach(function (card, cardIndex) {
      var isActive = cardIndex === index;
      card.classList.toggle("is-active", isActive);
      card.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    var name = sceneCards[index] ? sceneCards[index].getAttribute("data-scene") : "场景";
    showToast("已切换到「" + name + "」");
  }

  sceneCards.forEach(function (card, index) {
    card.addEventListener("click", function () {
      setScene(index);
    });
  });
})();
