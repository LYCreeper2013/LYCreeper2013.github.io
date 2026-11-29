(function () {
  "use strict";

  /* 移动端导航 */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("navMenu");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* 最新版本号：拿不到就保留 HTML 里的值 */
  var version = document.getElementById("latestVersion");
  if (version && window.fetch) {
    fetch("https://api.github.com/repos/LYCreeper2013/Kernel-Key-Launcher/releases/latest", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || typeof data.tag_name !== "string" || data.tag_name.trim() === "") {
          return;
        }
        var tag = data.tag_name.trim();
        var match = /(\d+\.\d+(?:\.\d+)?)/.exec(tag);
        version.textContent = match ? "v" + match[1] : tag;
        if (data.published_at) {
          version.title = "发布于 " + new Date(data.published_at).toLocaleDateString("zh-CN");
        }
      })
      .catch(function () {});
  }

  /* 截图切换（只有 gallery 页面有） */
  var shot = document.getElementById("shot");
  if (shot) {
    var captions = {
      personalization: "主题配色、背景图、背景音乐与自定义主页，修改后立即生效。",
      "custom-home": "XAML 自定义主页：可放置卡片、按钮、时钟、内存、进度条等元素。",
      coop: "联机页：自动安装陶瓦并创建房间，获取邀请码。",
      download: "下载页：版本列表、模组搜索与底部下载日志。",
      thanks: "鸣谢页：开发者、开源项目与项目入口。"
    };
    var cap = document.getElementById("cap");
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.dataset.shot;
        if (!key) {
          return;
        }
        tabs.forEach(function (item) {
          item.classList.remove("on");
          item.setAttribute("aria-selected", "false");
        });
        tab.classList.add("on");
        tab.setAttribute("aria-selected", "true");
        shot.src = "assets/shots/" + key + ".png";
        shot.alt = tab.textContent + "界面截图";
        if (cap && captions[key]) {
          cap.textContent = captions[key];
        }
      });
    });
  }

  /* 滚动入场，带兜底 */
  var targets = document.querySelectorAll(".card,.step,.dlCard,.rel,.frame,.tree");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window) || !targets.length) {
    return;
  }
  targets.forEach(function (node) { node.classList.add("rv"); });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }
      var el = entry.target;
      var index = Array.prototype.indexOf.call(el.parentNode.children, el) % 6;
      el.style.transitionDelay = index * 40 + "ms";
      el.classList.add("in");
      observer.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach(function (node) { observer.observe(node); });
  setTimeout(function () {
    targets.forEach(function (node) { node.classList.add("in"); });
  }, 1500);
})();