(function () {
  "use strict";

  var mainNav = document.querySelector("#mainNav");

  if (mainNav) {
    var navbarCollapse = mainNav.querySelector(".navbar-collapse");

    if (navbarCollapse && typeof bootstrap !== "undefined") {
      var collapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
      var navbarItems = navbarCollapse.querySelectorAll("a");

      for (var i = 0; i < navbarItems.length; i++) {
        navbarItems[i].addEventListener("click", function () {
          if (navbarCollapse.classList.contains("show")) {
            collapse.hide();
          }
        });
      }
    }

    var collapseNavbar = function () {
      var scrollTop =
        window.pageYOffset !== undefined
          ? window.pageYOffset
          : (document.documentElement || document.body.parentNode || document.body).scrollTop;

      if (scrollTop > 40) {
        mainNav.classList.add("navbar-shrink");
      } else {
        mainNav.classList.remove("navbar-shrink");
      }
    };

    collapseNavbar();
    document.addEventListener("scroll", collapseNavbar, { passive: true });
  }

  // Subtle scroll-triggered reveal that never leaves skipped/scrolled-past elements hidden
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal-up"));
  if (revealItems.length > 0 && "IntersectionObserver" in window) {
    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      document.documentElement.classList.add("js-reveal-ready");

      var revealVisibleOrPassed = function () {
        var viewH = window.innerHeight || document.documentElement.clientHeight;
        for (var j = revealItems.length - 1; j >= 0; j--) {
          var rect = revealItems[j].getBoundingClientRect();
          if (rect.top <= viewH + 40) {
            revealItems[j].classList.add("is-visible");
            revealItems.splice(j, 1);
          }
        }
      };

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
          revealVisibleOrPassed();
        },
        { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
      );

      revealItems.forEach(function (el) {
        observer.observe(el);
      });

      revealVisibleOrPassed();
      window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    }
  }

  // Bilingual WhatsApp Topic Picker before diverting to WhatsApp App / WhatsApp Web
  // (WhatsApp number is kept internal and never displayed on screen)
  function initWhatsAppLink() {
    var isChinese = (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;
    var waBase = ["https://wa.me/", "6016", "2020", "118"].join("");

    var copy = isChinese
      ? {
          fabLabel: "WhatsApp 联系我们",
          ariaLabel: "选择咨询主题并通过 WhatsApp 联系 Dbsoft Solution",
          modalTitle: "选择您想在 WhatsApp 咨询的主题",
          modalSubtitle: "点击下方任意主题，即可带着预设简短消息直接打开 WhatsApp。",
          closeAria: "关闭",
          customLabel: "或输入其他简短咨询内容",
          customPlaceholder: "例如：我想了解贵公司的定制系统报价...",
          customBtn: "打开 WhatsApp 发送",
          defaultText: "您好 Dbsoft，我想咨询贵公司的定制数据库与 FileMaker 方案。",
          topics: [
            {
              title: "定制数据库开发",
              message: "您好 Dbsoft，我对企业定制数据库开发服务感兴趣，想了解更多详情。"
            },
            {
              title: "租赁使用模式 (Rent-to-Use)",
              message: "您好 Dbsoft，我想进一步了解软件租赁使用模式的方案与费用。"
            },
            {
              title: "Claris FileMaker AI 智能集成",
              message: "您好 Dbsoft，我想咨询如何将 AI 功能集成到 Claris FileMaker 系统中。"
            },
            {
              title: "工作流自动化与系统整合",
              message: "您好 Dbsoft，我希望了解如何整合现有系统并实现业务工作流自动化。"
            },
            {
              title: "预约方案咨询 / 演示",
              message: "您好 Dbsoft，我想预约一次方案咨询，沟通我们的业务系统需求。"
            },
            {
              title: "技术支持与现有系统升级",
              message: "您好 Dbsoft，我需要现有 FileMaker 数据库的技术支持或版本升级服务。"
            }
          ]
        }
      : {
          fabLabel: "WhatsApp Us",
          ariaLabel: "Choose a topic to contact Dbsoft Solution on WhatsApp",
          modalTitle: "Choose a Topic to Discuss",
          modalSubtitle: "Select a quick topic below to open WhatsApp with a pre-filled message.",
          closeAria: "Close",
          customLabel: "Or write your own short message",
          customPlaceholder: "e.g., I would like to ask about custom software for my team...",
          customBtn: "Continue to WhatsApp",
          defaultText: "Hi Dbsoft, I would like to inquire about your custom database solutions.",
          topics: [
            {
              title: "Custom Database Development",
              message: "Hi Dbsoft, I am interested in Custom Database Development for my business."
            },
            {
              title: "Rent-to-Use Software Model",
              message: "Hi Dbsoft, I am interested to know more about the Rent-to-Use software model."
            },
            {
              title: "Claris FileMaker AI Integration",
              message: "Hi Dbsoft, I would like to ask about integrating AI features into Claris FileMaker."
            },
            {
              title: "Workflow Automation & System Integration",
              message: "Hi Dbsoft, I need help integrating our existing systems and automating workflows."
            },
            {
              title: "Schedule a Consultation / Demo",
              message: "Hi Dbsoft, I would like to schedule a consultation to discuss our business requirements."
            },
            {
              title: "Technical Support & System Upgrade",
              message: "Hi Dbsoft, I need technical support or an upgrade for an existing FileMaker database."
            }
          ]
        };

    var waSvg =
      '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">' +
      '<path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 29.02l6.78-1.778A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.43a10.6 10.6 0 0 1-5.405-1.48l-.388-.23-4.022 1.055 1.074-3.922-.252-.402a10.57 10.57 0 0 1-1.622-5.65c0-5.854 4.762-10.616 10.615-10.616 5.854 0 10.616 4.762 10.616 10.616 0 5.853-4.762 10.63-10.616 10.63zm5.822-7.952c-.32-.16-1.888-.932-2.18-1.038-.293-.107-.506-.16-.72.16-.212.32-.825 1.038-1.012 1.25-.186.214-.373.24-.692.08-.32-.16-1.35-.498-2.57-1.586-.95-.847-1.59-1.894-1.777-2.214-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.212-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.719-1.732-.985-2.37-.26-.624-.524-.54-.72-.55h-.613c-.213 0-.56.08-.852.4-.293.32-1.119 1.092-1.119 2.664s1.145 3.09 1.305 3.303c.16.213 2.254 3.442 5.46 4.826.762.33 1.358.526 1.822.674.766.244 1.463.21 2.014.127.614-.092 1.888-.772 2.154-1.518.266-.746.266-1.385.186-1.518-.08-.133-.293-.213-.612-.373z"/>' +
      "</svg>";

    function divertToWhatsApp(message) {
      var text = (message || "").trim() || copy.defaultText;
      var targetUrl = waBase + "?text=" + encodeURIComponent(text);
      var win = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (!win) {
        window.location.href = targetUrl;
      }
    }

    // Build topic selection modal
    var modalEl = document.createElement("div");
    modalEl.className = "modal fade wa-topic-modal";
    modalEl.id = "waTopicModal";
    modalEl.tabIndex = -1;
    modalEl.setAttribute("aria-labelledby", "waTopicModalLabel");
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.innerHTML =
      '<div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">' +
      '  <div class="modal-content">' +
      '    <div class="modal-header">' +
      '      <div class="d-flex align-items-center gap-2 text-white">' +
      '        <span style="width:24px;height:24px;display:inline-flex;">' + waSvg + "</span>" +
      '        <h2 class="modal-title h5 fw-bold mb-0 text-white" id="waTopicModalLabel">' + copy.modalTitle + "</h2>" +
      "      </div>" +
      '      <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="' + copy.closeAria + '"></button>' +
      "    </div>" +
      '    <div class="modal-body">' +
      '      <p class="small mb-3">' + copy.modalSubtitle + "</p>" +
      '      <div class="wa-topic-list" id="waTopicOptionList"></div>' +
      '      <form class="wa-custom-box" id="waCustomTopicForm">' +
      '        <label for="waCustomTopicInput" class="form-label small fw-semibold mb-2">' + copy.customLabel + "</label>" +
      '        <textarea class="form-control wa-custom-input mb-2" id="waCustomTopicInput" rows="2" placeholder="' + copy.customPlaceholder + '"></textarea>' +
      '        <button type="submit" class="btn btn-whatsapp w-100 rounded-pill py-2">' +
      '          <i class="fab fa-whatsapp me-2"></i><span>' + copy.customBtn + "</span>" +
      "        </button>" +
      "      </form>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(modalEl);

    var modalInstance =
      typeof bootstrap !== "undefined" ? new bootstrap.Modal(modalEl) : null;
    var optionList = document.getElementById("waTopicOptionList");
    var customForm = document.getElementById("waCustomTopicForm");
    var customInput = document.getElementById("waCustomTopicInput");

    copy.topics.forEach(function (topic) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wa-topic-option";
      btn.innerHTML =
        "<div>" +
        '  <span class="wa-topic-option-title">' + topic.title + "</span>" +
        '  <span class="wa-topic-option-preview">' + topic.message + "</span>" +
        "</div>" +
        '<span class="wa-topic-option-icon"><i class="fab fa-whatsapp"></i></span>';

      btn.addEventListener("click", function () {
        if (modalInstance) modalInstance.hide();
        divertToWhatsApp(topic.message);
      });
      optionList.appendChild(btn);
    });

    customForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = (customInput.value || "").trim();
      if (modalInstance) modalInstance.hide();
      divertToWhatsApp(val || copy.defaultText);
    });

    function openTopicPicker(e) {
      if (e) e.preventDefault();
      if (modalInstance) {
        modalInstance.show();
      } else {
        divertToWhatsApp(copy.defaultText);
      }
    }

    // Floating WhatsApp pill button
    var root = document.createElement("div");
    root.className = "wa-float-root";
    var floatBtn = document.createElement("button");
    floatBtn.type = "button";
    floatBtn.className = "wa-float-btn";
    floatBtn.setAttribute("aria-label", copy.ariaLabel);
    floatBtn.innerHTML = waSvg + "<span>" + copy.fabLabel + "</span>";
    floatBtn.addEventListener("click", openTopicPicker);
    root.appendChild(floatBtn);
    document.body.appendChild(root);

    // Page WhatsApp triggers
    var pageTriggers = document.querySelectorAll("[data-wa-link]");
    for (var k = 0; k < pageTriggers.length; k++) {
      pageTriggers[k].addEventListener("click", openTopicPicker);
    }
  }

  // Hero Video Showcase Controls (respects reduced motion, supports Mute/Unmute & Replay)
  function initHeroVideoShowcase() {
    var video = document.getElementById("heroShowcaseVideo");
    if (!video) return;

    var muteBtn = document.getElementById("heroVideoMuteBtn");
    var replayBtn = document.getElementById("heroVideoReplayBtn");
    var isChinese = (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;

    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      video.removeAttribute("autoplay");
      video.pause();
    }

    function syncMuteLabel() {
      if (!muteBtn) return;
      var icon = muteBtn.querySelector("i");
      var text = muteBtn.querySelector("span");
      if (video.muted) {
        if (icon) icon.className = "fas fa-volume-mute";
        if (text) text.textContent = isChinese ? "开启声音" : "Sound On";
        muteBtn.setAttribute("aria-pressed", "false");
      } else {
        if (icon) icon.className = "fas fa-volume-up";
        if (text) text.textContent = isChinese ? "静音" : "Mute";
        muteBtn.setAttribute("aria-pressed", "true");
      }
    }

    if (muteBtn) {
      syncMuteLabel();
      muteBtn.addEventListener("click", function () {
        video.muted = !video.muted;
        if (video.ended) {
          try { video.currentTime = 0; } catch (err) {}
          video.play().catch(function () {});
        } else if (video.paused) {
          video.play().catch(function () {});
        }
        syncMuteLabel();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        video.pause();
        try {
          video.currentTime = 0;
        } catch (err) {}

        if (video.currentTime > 0.25 || video.ended) {
          video.load();
        }
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            video.muted = true;
            syncMuteLabel();
            video.play().catch(function () {});
          });
        }
      });
    }
  }

  // Fullscreen Image Lightbox for Portfolio Modal Screenshots
  function initImageLightbox() {
    var frames = document.querySelectorAll(".modal-screenshot-frame");
    if (!frames || frames.length === 0) return;

    var isChinese = (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;
    var hintLabel = isChinese ? "点击全屏放大" : "Tap to enlarge";
    var zoomLabel = isChinese ? "放大" : "Zoom";
    var resetLabel = isChinese ? "还原" : "Fit";
    var closeLabel = isChinese ? "关闭" : "Close";

    var lightbox = document.createElement("div");
    lightbox.className = "db-lightbox";
    lightbox.id = "dbImageLightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.innerHTML =
      '<div class="db-lightbox-bar">' +
      '  <p class="db-lightbox-caption" id="dbLightboxCaption"></p>' +
      '  <div class="db-lightbox-actions">' +
      '    <button type="button" class="db-lightbox-btn" id="dbLightboxZoomBtn"><i class="fas fa-search-plus"></i><span>' + zoomLabel + "</span></button>" +
      '    <button type="button" class="db-lightbox-btn" id="dbLightboxCloseBtn" aria-label="' + closeLabel + '"><i class="fas fa-times"></i><span>' + closeLabel + "</span></button>" +
      "  </div>" +
      "</div>" +
      '<div class="db-lightbox-stage" id="dbLightboxStage">' +
      '  <img id="dbLightboxImg" src="" alt="">' +
      "</div>";

    document.body.appendChild(lightbox);

    var lbImg = document.getElementById("dbLightboxImg");
    var lbCaption = document.getElementById("dbLightboxCaption");
    var lbZoomBtn = document.getElementById("dbLightboxZoomBtn");
    var lbCloseBtn = document.getElementById("dbLightboxCloseBtn");
    var lbStage = document.getElementById("dbLightboxStage");

    function setZoom(zoomed) {
      lightbox.classList.toggle("is-zoomed", zoomed);
      var icon = lbZoomBtn.querySelector("i");
      var text = lbZoomBtn.querySelector("span");
      if (zoomed) {
        if (icon) icon.className = "fas fa-search-minus";
        if (text) text.textContent = resetLabel;
      } else {
        if (icon) icon.className = "fas fa-search-plus";
        if (text) text.textContent = zoomLabel;
      }
    }

    function openLightbox(img) {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || "";
      lbCaption.textContent = img.alt || "";
      setZoom(false);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      setZoom(false);
    }

    lbZoomBtn.addEventListener("click", function () {
      setZoom(!lightbox.classList.contains("is-zoomed"));
    });

    lbCloseBtn.addEventListener("click", closeLightbox);

    lbStage.addEventListener("click", function (e) {
      if (e.target === lbStage) {
        closeLightbox();
      }
    });

    lbImg.addEventListener("click", function () {
      setZoom(!lightbox.classList.contains("is-zoomed"));
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });

    for (var i = 0; i < frames.length; i++) {
      (function (frame) {
        var img = frame.querySelector("img");
        if (!img) return;
        var hint = document.createElement("span");
        hint.className = "modal-zoom-hint";
        hint.innerHTML = '<i class="fas fa-search-plus"></i><span>' + hintLabel + "</span>";
        frame.appendChild(hint);
        frame.setAttribute("role", "button");
        frame.setAttribute("tabindex", "0");
        frame.setAttribute("aria-label", (img.alt ? img.alt + " — " : "") + hintLabel);
        frame.addEventListener("click", function () {
          openLightbox(img);
        });
        frame.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(img);
          }
        });
      })(frames[i]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initHeroVideoShowcase();
      initWhatsAppLink();
      initImageLightbox();
    });
  } else {
    initHeroVideoShowcase();
    initWhatsAppLink();
    initImageLightbox();
  }
})();
