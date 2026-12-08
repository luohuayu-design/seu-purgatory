(function () {
  var dialog = document.getElementById("xkDialog");
  var dialogBody = document.getElementById("xkDialogBody");
  var dialogOk = document.getElementById("xkDialogOk");
  var dialogClose = document.getElementById("xkDialogClose");
  var startBtn = document.getElementById("courseStart");

  function showDialog(text) {
    if (!dialog) return;
    dialogBody.textContent = text;
    dialog.hidden = false;
  }

  function hideDialog() {
    if (!dialog) return;
    dialog.hidden = true;
  }

  if (startBtn) {
    startBtn.addEventListener("click", function () {
      showDialog("当前访问人数过多，请稍后再试。");
    });
  }

  if (dialogOk) dialogOk.addEventListener("click", hideDialog);
  if (dialogClose) dialogClose.addEventListener("click", hideDialog);
  if (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) hideDialog();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") hideDialog();
  });

  var toast = null;
  var toastTimer = 0;

  function showToast(message) {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "xk-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-show");
    }, 1600);
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-toast]"), function (element) {
    element.addEventListener("click", function (event) {
      event.preventDefault();
      showToast(element.getAttribute("data-toast"));
    });
  });
})();
