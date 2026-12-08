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

  var backTop = document.getElementById("adminBackTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      var body = document.querySelector(".layui-body");
      if (body) body.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
