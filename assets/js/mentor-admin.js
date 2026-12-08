(function () {
  "use strict";

  var toast = document.getElementById("adminToast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 1800);
  }

  /* 顶部导航和侧栏树形菜单：点击展开/收起 */
  Array.prototype.forEach.call(
    document.querySelectorAll(".layui-nav .layui-nav-item > a"),
    function (link) {
      link.addEventListener("click", function (event) {
        var item = this.parentNode;
        var child = item.querySelector(":scope > .layui-nav-child");
        if (!child) return;

        event.preventDefault();

        if (item.closest(".layui-nav-tree")) {
          var opening = !item.classList.contains("layui-nav-itemed");
          if (opening) {
            Array.prototype.forEach.call(item.parentNode.children, function (sibling) {
              if (sibling !== item) sibling.classList.remove("layui-nav-itemed");
            });
          }
          item.classList.toggle("layui-nav-itemed");
          return;
        }

        Array.prototype.forEach.call(
          document.querySelectorAll(
            ".layui-layout-right > .layui-nav-item, .layui-layout-left > .layui-nav-item"
          ),
          function (other) {
            if (other !== item) other.classList.remove("layui-nav-itemed");
          }
        );
        item.classList.toggle("layui-nav-itemed");
      });
    }
  );

  /* 侧栏子菜单切换内容 */
  var sections = document.querySelectorAll(".admin-page-section");
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-page]"),
    function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var page = this.getAttribute("data-page");
        var target = document.querySelector(
          '.admin-page-section[data-page="' + page + '"]'
        );
        if (!target) return;

        Array.prototype.forEach.call(sections, function (section) {
          section.hidden = section !== target;
        });

        Array.prototype.forEach.call(
          document.querySelectorAll("#adminMenu dd"),
          function (dd) {
            dd.classList.remove("layui-this");
          }
        );

        var dd = this.closest("dd");
        if (dd) dd.classList.add("layui-this");
      });
    }
  );

  /* 轻提示 */
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-toast]"),
    function (element) {
      element.addEventListener("click", function (event) {
        event.preventDefault();
        showToast(this.getAttribute("data-toast"));
      });
    }
  );

  var modal = document.getElementById("adminModal");
  var modalTitle = document.getElementById("adminModalTitle");
  var modalBody = document.getElementById("adminModalBody");

  function closeTopMenus() {
    Array.prototype.forEach.call(
      document.querySelectorAll(
        ".layui-layout-right > .layui-nav-item.layui-nav-itemed, .layui-layout-left > .layui-nav-item.layui-nav-itemed"
      ),
      function (item) {
        item.classList.remove("layui-nav-itemed");
      }
    );
  }

  function openModal(title, html) {
    if (!modal) return;
    closeTopMenus();
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  function profileHtml() {
    return (
      '<div class="admin-profile">' +
      '<img src="../assets/images/seu-official/seu-badge.jpg" alt="">' +
      "<div><h3>SEUer</h3><p>吴健雄学院 · 2026级本科生</p></div>" +
      "</div>" +
      '<div class="admin-info">' +
      "<div><span>学号</span><span>2026XXXXXX</span></div>" +
      "<div><span>身份</span><span>本科生</span></div>" +
      "<div><span>学院</span><span>吴健雄学院</span></div>" +
      "<div><span>导师交流</span><span>未预约</span></div>" +
      "</div>"
    );
  }

  function lectureInfo(lecture) {
    if (lecture.indexOf("国歌") >= 0) {
      return {
        time: "2026/11/13 18:30",
        speaker: "章世和",
        quota: "100"
      };
    }
    return {
      time: "2026/11/06 18:30",
      speaker: "胡阿祥",
      quota: "900"
    };
  }

  document.addEventListener("click", function (event) {
    var actionElement = event.target.closest("[data-action]");

    if (actionElement) {
      event.preventDefault();
      var action = actionElement.getAttribute("data-action");

      if (action === "profile") {
        openModal("个人中心", profileHtml());
        return;
      }

      var lecture = actionElement.getAttribute("data-lecture") || "";
      var info = lectureInfo(lecture);

      if (action === "upload") {
        openModal(
          "上传报告",
          "<p><strong>" +
            lecture +
            "</strong></p>" +
            "<p>演示版暂未接入真实上传接口。</p>" +
            "<p>正式版会在这里选择报告文件并提交审核。</p>"
        );
      } else if (action === "signin") {
        openModal(
          "签到信息",
          "<p><strong>" +
            lecture +
            "</strong></p>" +
            "<p>签到状态：已签到</p>" +
            "<p>签到时间：" +
            info.time.replace("18:30", "18:12") +
            "</p>" +
            "<p>签到地点：九龙湖校区人文讲座报告厅</p>"
        );
      } else if (action === "detail") {
        openModal(
          "讲座详情",
          "<p><strong>" +
            lecture +
            "</strong></p>" +
            "<p>举办时间：" +
            info.time +
            "</p>" +
            "<p>主讲人：" +
            info.speaker +
            "</p>" +
            "<p>报名名额：" +
            info.quota +
            "</p>" +
            "<p>报名结果：待审核</p>" +
            "<p>最终状态：已上传</p>"
        );
      }
      return;
    }

    if (event.target.closest("[data-close]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });

  /* ---------- 预约玩法 ---------- */
  var yuyueLayer = document.getElementById("yuyueLayer");
  var yuyueTimer = document.getElementById("yuyueTimer");
  var yuyueSno = document.getElementById("yuyueSno");
  var yuyueName = document.getElementById("yuyueName");
  var yuyuePhone = document.getElementById("yuyuePhone");
  var yuyueSave = document.getElementById("yuyueSave");
  var yuyueClose = document.getElementById("yuyueClose");
  var yuyueDialog = document.getElementById("yuyueDialog");
  var yuyueDialogBody = document.getElementById("yuyueDialogBody");
  var yuyueDialogOk = document.getElementById("yuyueDialogOk");
  var yuyueDialogClose = document.getElementById("yuyueDialogClose");
  var yuyueMyRow = document.getElementById("yuyueMyRow");

  var yuyueMode = "first";
  var yuyueRecord = null;
  var yuyueStart = 0;
  var yuyueRaf = null;
  var yuyueDialogAction = null;
  var yuyueSuggestBoxes = document.querySelectorAll(".yuyue-suggest");

  function hideYuyueSuggests() {
    Array.prototype.forEach.call(yuyueSuggestBoxes, function (box) {
      box.hidden = true;
    });
  }

  Array.prototype.forEach.call(yuyueSuggestBoxes, function (box) {
    var field = box.closest(".yuyue-field");
    var input = field.querySelector("input");
    var option = box.querySelector("button");

    function showSuggest() {
      hideYuyueSuggests();
      box.hidden = false;
    }

    input.addEventListener("focus", showSuggest);
    input.addEventListener("click", showSuggest);
    option.addEventListener("click", function () {
      input.value = option.getAttribute("data-value");
      box.hidden = true;
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest || !event.target.closest(".yuyue-field")) {
      hideYuyueSuggests();
    }
  });

  function pad2(value) {
    return value < 10 ? "0" + value : "" + value;
  }

  function formatYuyueTime(centiseconds) {
    var total = 4499000 + centiseconds;
    var cs = total % 100;
    var seconds = Math.floor(total / 100);
    var hh = Math.floor(seconds / 3600) % 24;
    var mm = Math.floor((seconds % 3600) / 60);
    var ss = seconds % 60;
    return pad2(hh) + ":" + pad2(mm) + ":" + pad2(ss) + "." + pad2(cs);
  }

  function tickYuyueTimer() {
    if (yuyueTimer.hidden) return;
    var cs = Math.floor((performance.now() - yuyueStart) / 10);
    yuyueTimer.textContent = formatYuyueTime(cs);
    yuyueTimer.classList.toggle("is-urgent", cs >= 700 && cs < 1000);
    yuyueRaf = requestAnimationFrame(tickYuyueTimer);
  }

  function openYuyue(mode) {
    if (!yuyueLayer) return;
    yuyueMode = mode;
    yuyueLayer.hidden = false;
    yuyueTimer.hidden = mode !== "second";
    hideYuyueSuggests();

    if (yuyueRaf) {
      cancelAnimationFrame(yuyueRaf);
      yuyueRaf = null;
    }

    if (mode === "second") {
      yuyueStart = performance.now();
      yuyueTimer.textContent = "12:29:50.00";
      yuyueTimer.classList.remove("is-urgent");
      yuyueRaf = requestAnimationFrame(tickYuyueTimer);
    }

    if (yuyueRecord) {
      yuyueSno.value = yuyueRecord.sno;
      yuyueName.value = yuyueRecord.name;
      yuyuePhone.value = yuyueRecord.phone;
    } else {
      yuyueSno.value = "";
      yuyueName.value = "";
      yuyuePhone.value = "";
    }
  }

  function closeYuyue() {
    if (!yuyueLayer) return;
    yuyueLayer.hidden = true;
    yuyueTimer.hidden = true;
    yuyueTimer.classList.remove("is-urgent");
    hideYuyueSuggests();
    if (yuyueRaf) {
      cancelAnimationFrame(yuyueRaf);
      yuyueRaf = null;
    }
  }

  function showYuyueDialog(message, options) {
    options = options || {};
    yuyueDialogBody.textContent = message;
    yuyueDialogOk.textContent = options.okText || "确定";
    yuyueDialogAction = options.onOk || null;
    yuyueDialog.hidden = false;
  }

  function closeYuyueDialog() {
    if (!yuyueDialog) return;
    yuyueDialog.hidden = true;
    yuyueDialogAction = null;
  }

  function saveYuyue() {
    var sno = yuyueSno.value.trim();
    var name = yuyueName.value.trim();
    var phone = yuyuePhone.value.trim();

    if (!sno || !name || !phone) {
      showToast("没有填写完成");
      return;
    }

    if (sno !== "61520000" || name !== "SEUer" || phone !== "18877776666") {
      showToast("信息错误");
      return;
    }

    if (yuyueMode === "first") {
      yuyueRecord = { sno: sno, name: name, phone: phone };
      if (yuyueMyRow) yuyueMyRow.hidden = false;
      showYuyueDialog("抱歉，服务器发生内部错误，我们将尽快修复");
      return;
    }

    var elapsed = (performance.now() - yuyueStart) / 1000;

    if (elapsed < 10) {
      showYuyueDialog(
        "预约失败: 不在可报名时间【2026-12-32 12:30至2026-12-32 13:30】内。"
      );
      return;
    }

    var success = false;
    if (elapsed < 10.1) {
      success = true;
    } else if (elapsed < 10.2) {
      success = Math.random() < 0.6;
    } else if (elapsed < 10.3) {
      success = Math.random() < 0.2;
    }

    if (!success) {
      showYuyueDialog("预约人数已满。");
      return;
    }

    showYuyueDialog("预约成功");
    setTimeout(function () {
      closeYuyueDialog();
      showYuyueDialog("恭喜你抢到导师交流了，请返回主菜单", {
        okText: "返回主菜单",
        onOk: function () {
          window.location.href = "../index.html";
        }
      });
    }, 3000);
  }

  Array.prototype.forEach.call(
    document.querySelectorAll("[data-yuyue-mode]"),
    function (button) {
      button.addEventListener("click", function () {
        openYuyue(this.getAttribute("data-yuyue-mode"));
      });
    }
  );

  if (yuyueSave) yuyueSave.addEventListener("click", saveYuyue);
  if (yuyueClose) yuyueClose.addEventListener("click", closeYuyue);
  if (yuyueDialogClose) yuyueDialogClose.addEventListener("click", closeYuyueDialog);
  if (yuyueDialogOk) {
    yuyueDialogOk.addEventListener("click", function () {
      var action = yuyueDialogAction;
      closeYuyueDialog();
      if (action) action();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (document.querySelector(".yuyue-suggest:not([hidden])")) {
      hideYuyueSuggests();
      return;
    }
    if (yuyueDialog && !yuyueDialog.hidden) {
      closeYuyueDialog();
      return;
    }
    if (yuyueLayer && !yuyueLayer.hidden) closeYuyue();
  });

  var backTop = document.getElementById("adminBackTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      var body = document.querySelector(".layui-body");
      if (body) body.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
