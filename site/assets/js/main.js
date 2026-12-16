(function () {
  "use strict";

  var navToggle = document.querySelector("[data-nav-toggle]");
  var navMenu = document.getElementById("primary-nav");

  if (navToggle && navMenu) {
    var setNavOpen = function (open) {
      navToggle.setAttribute("aria-expanded", String(open));
      navMenu.classList.toggle("is-open", open);
    };

    navToggle.addEventListener("click", function () {
      var willOpen = navToggle.getAttribute("aria-expanded") !== "true";
      setNavOpen(willOpen);
      if (willOpen) {
        var firstLink = navMenu.querySelector("a");
        if (firstLink) {
          firstLink.focus();
        }
      }
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  var motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var prefersReduced = function () {
    return Boolean(motionQuery && motionQuery.matches);
  };

  // Build top green scroll progress line and floating 3D pill navbar
  var headerEl = document.querySelector(".site-header");
  var footerEl = document.querySelector(".site-footer");
  var headerBrand = headerEl ? headerEl.querySelector(".brand") : null;
  var headerMark = headerEl ? headerEl.querySelector(".brand-mark") : null;

  var progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  var progressFill = document.createElement("div");
  progressFill.className = "scroll-progress-fill";
  progressBar.appendChild(progressFill);
  document.body.appendChild(progressBar);

  var floatingPill = null;
  var pillToggle = null;
  var pillDrawer = null;
  var dismissInstallToast = null;

  function setPillDrawerOpen(open) {
    if (!pillToggle || !pillDrawer) {
      return;
    }
    if (open && dismissInstallToast) {
      dismissInstallToast(false);
    }
    pillToggle.setAttribute("aria-expanded", String(open));
    pillDrawer.classList.toggle("is-open", open);
  }

  if (headerEl && headerBrand) {
    var rawBrandHref = headerBrand.getAttribute("href") || "./";
    var basePrefix = rawBrandHref === "./" ? "" : rawBrandHref;
    var logoSrc = headerMark ? headerMark.getAttribute("src") : "assets/icons/logo.svg";
    var currentPath = window.location.pathname;

    var pillDefs = [
      { label: "How it works", href: (basePrefix || "") + "#how-it-works" },
      { label: "Pricing", href: basePrefix + "pricing/" },
      { label: "Privacy", href: basePrefix + "privacy/" },
      { label: "Support", href: basePrefix + "support/" }
    ];

    floatingPill = document.createElement("nav");
    floatingPill.className = "floating-pill";
    floatingPill.setAttribute("aria-label", "Floating navigation");
    floatingPill.setAttribute("aria-hidden", "true");
    if ("inert" in floatingPill) {
      floatingPill.inert = true;
    }

    var pillBar = document.createElement("div");
    pillBar.className = "pill-bar";

    var pillBrand = document.createElement("a");
    pillBrand.className = "pill-brand";
    pillBrand.href = rawBrandHref;
    pillBrand.setAttribute("aria-label", "Smelt home");
    var pillLogo = document.createElement("img");
    pillLogo.className = "brand-mark";
    pillLogo.src = logoSrc;
    pillLogo.width = 38;
    pillLogo.height = 38;
    pillLogo.alt = "";
    pillBrand.appendChild(pillLogo);

    var pillList = document.createElement("ul");
    pillList.className = "pill-links";

    var drawerList = document.createElement("ul");
    drawerList.className = "pill-drawer-links";

    pillDefs.forEach(function (item) {
      var makeItem = function () {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.className = "pill-link";
        a.href = item.href;
        a.textContent = item.label;
        if (item.href.indexOf("#") === -1) {
          try {
            var resolved = new URL(item.href, window.location.href);
            if (resolved.pathname === currentPath) {
              a.setAttribute("aria-current", "page");
            }
          } catch (e) {
            // ignore URL parse error
          }
        }
        li.appendChild(a);
        return li;
      };
      pillList.appendChild(makeItem());
      drawerList.appendChild(makeItem());
    });

    var pillActions = document.createElement("div");
    pillActions.className = "pill-actions";

    var pillCta = document.createElement("button");
    pillCta.type = "button";
    pillCta.className = "btn btn-primary btn-sm pill-cta";
    pillCta.setAttribute("data-install-trigger", "");
    pillCta.setAttribute("data-scroll-notice", "");
    pillCta.setAttribute("aria-expanded", "false");
    pillCta.setAttribute("aria-controls", "install-status");
    pillCta.textContent = "Add to Chrome";

    pillToggle = document.createElement("button");
    pillToggle.type = "button";
    pillToggle.className = "pill-toggle";
    pillToggle.setAttribute("aria-expanded", "false");
    pillToggle.setAttribute("aria-controls", "floating-pill-drawer");
    pillToggle.setAttribute("aria-label", "Toggle floating navigation menu");

    var menuSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    menuSvg.setAttribute("class", "icon-sm");
    menuSvg.setAttribute("viewBox", "0 0 24 24");
    menuSvg.setAttribute("fill", "none");
    menuSvg.setAttribute("stroke", "currentColor");
    menuSvg.setAttribute("stroke-width", "1.5");
    menuSvg.setAttribute("stroke-linecap", "round");
    menuSvg.setAttribute("aria-hidden", "true");
    [7, 12, 17].forEach(function (y) {
      var ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ln.setAttribute("x1", "4");
      ln.setAttribute("y1", String(y));
      ln.setAttribute("x2", "20");
      ln.setAttribute("y2", String(y));
      menuSvg.appendChild(ln);
    });
    pillToggle.appendChild(menuSvg);

    pillActions.appendChild(pillCta);
    pillActions.appendChild(pillToggle);

    pillBar.appendChild(pillBrand);
    pillBar.appendChild(pillList);
    pillBar.appendChild(pillActions);

    pillDrawer = document.createElement("div");
    pillDrawer.id = "floating-pill-drawer";
    pillDrawer.className = "pill-drawer";
    pillDrawer.appendChild(drawerList);

    floatingPill.appendChild(pillBar);
    floatingPill.appendChild(pillDrawer);
    document.body.appendChild(floatingPill);

    pillToggle.addEventListener("click", function () {
      var willOpen = pillToggle.getAttribute("aria-expanded") !== "true";
      setPillDrawerOpen(willOpen);
      if (willOpen) {
        var first = pillDrawer.querySelector("a");
        if (first) {
          first.focus();
        }
      }
    });

    pillDrawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setPillDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && pillDrawer.classList.contains("is-open")) {
        setPillDrawerOpen(false);
        pillToggle.focus();
      }
    });
  }

  // Full-viewport sticky sections + calmer wheel/anchor scroll pacing
  var mainEl = document.getElementById("main-content");
  var sections = mainEl
    ? Array.prototype.filter.call(mainEl.children, function (el) {
        return el.tagName === "SECTION";
      })
    : [];
  var stickyRaf = 0;
  var chromeRaf = 0;
  var anchorRaf = 0;
  var wheelRaf = 0;
  var wheelCurrentY = window.scrollY;
  var wheelTargetY = window.scrollY;
  var lastWheelTs = 0;
  var suppressFocusScroll = false;
  var pillVisible = false;

  function getMaxScrollY() {
    var vh = document.documentElement.clientHeight || window.innerHeight;
    return Math.max(0, document.documentElement.scrollHeight - vh);
  }

  function updateScrollChrome() {
    chromeRaf = 0;
    var maxScroll = getMaxScrollY();
    var sy = window.scrollY;
    var progress = maxScroll > 0 ? Math.min(1, Math.max(0, sy / maxScroll)) : 0;
    progressFill.style.transform = "scaleX(" + progress.toFixed(4) + ")";

    if (floatingPill && headerEl) {
      var hRect = headerEl.getBoundingClientRect();
      var shouldShow = pillVisible ? sy > 44 && hRect.bottom <= 28 : sy > 72 && hRect.bottom <= 8;
      if (shouldShow !== pillVisible) {
        pillVisible = shouldShow;
        floatingPill.classList.toggle("is-visible", shouldShow);
        floatingPill.setAttribute("aria-hidden", String(!shouldShow));
        if ("inert" in floatingPill) {
          floatingPill.inert = !shouldShow;
        }
        if (!shouldShow) {
          setPillDrawerOpen(false);
        }
      }
    }
  }

  function scheduleChromeSync() {
    if (!chromeRaf) {
      chromeRaf = window.requestAnimationFrame(updateScrollChrome);
    }
  }

  function cancelScrollAnimations() {
    if (anchorRaf) {
      window.cancelAnimationFrame(anchorRaf);
      anchorRaf = 0;
    }
    if (wheelRaf) {
      window.cancelAnimationFrame(wheelRaf);
      wheelRaf = 0;
      lastWheelTs = 0;
    }
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animateScrollTo(targetY, smooth) {
    var clamped = Math.max(0, Math.min(getMaxScrollY(), Math.round(targetY)));
    cancelScrollAnimations();
    if (!smooth || prefersReduced()) {
      window.scrollTo({ top: clamped, left: 0, behavior: "instant" });
      wheelCurrentY = wheelTargetY = clamped;
      scheduleChromeSync();
      return;
    }
    var startY = window.scrollY;
    var delta = clamped - startY;
    if (Math.abs(delta) < 2) {
      window.scrollTo({ top: clamped, left: 0, behavior: "instant" });
      wheelCurrentY = wheelTargetY = clamped;
      scheduleChromeSync();
      return;
    }
    var duration = Math.min(1300, Math.max(760, 620 + Math.abs(delta) * 0.18));
    var startTime = 0;

    function tick(now) {
      if (!startTime) {
        startTime = now;
      }
      var elapsed = now - startTime;
      var t = Math.min(1, elapsed / duration);
      var y = startY + delta * easeInOutCubic(t);
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      if (t < 1) {
        anchorRaf = window.requestAnimationFrame(tick);
      } else {
        anchorRaf = 0;
        wheelCurrentY = wheelTargetY = window.scrollY;
        scheduleChromeSync();
      }
    }

    anchorRaf = window.requestAnimationFrame(tick);
  }

  function stepWheelScroll(ts) {
    var dt = lastWheelTs ? Math.min(0.05, (ts - lastWheelTs) / 1000) : 0.016;
    lastWheelTs = ts;
    var maxScroll = getMaxScrollY();
    wheelTargetY = Math.max(0, Math.min(maxScroll, wheelTargetY));
    var diff = wheelTargetY - wheelCurrentY;

    if (Math.abs(diff) < 0.35) {
      window.scrollTo({ top: Math.round(wheelTargetY), left: 0, behavior: "instant" });
      wheelRaf = 0;
      lastWheelTs = 0;
      scheduleChromeSync();
      return;
    }

    var factor = 1 - Math.exp(-9.5 * dt);
    wheelCurrentY += diff * factor;
    window.scrollTo({ top: wheelCurrentY, left: 0, behavior: "instant" });
    wheelRaf = window.requestAnimationFrame(stepWheelScroll);
  }

  function hasScrollableAncestor(node) {
    var el = node && node.nodeType === 1 ? node : node && node.parentElement;
    while (el && el !== document.body && el !== document.documentElement) {
      var cs = window.getComputedStyle(el);
      if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
        return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  window.addEventListener(
    "wheel",
    function (event) {
      if (prefersReduced() || event.ctrlKey || event.defaultPrevented) {
        return;
      }
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.deltaY === 0) {
        return;
      }
      if (hasScrollableAncestor(event.target)) {
        return;
      }
      event.preventDefault();
      if (anchorRaf) {
        window.cancelAnimationFrame(anchorRaf);
        anchorRaf = 0;
      }
      var vh = document.documentElement.clientHeight || window.innerHeight;
      var deltaPx = event.deltaY;
      if (event.deltaMode === 1) {
        deltaPx *= 16;
      } else if (event.deltaMode === 2) {
        deltaPx *= vh;
      }
      if (!wheelRaf) {
        wheelCurrentY = window.scrollY;
        wheelTargetY = window.scrollY;
        lastWheelTs = 0;
      }
      wheelTargetY = Math.max(0, Math.min(getMaxScrollY(), wheelTargetY + deltaPx * 0.55));
      if (!wheelRaf) {
        wheelRaf = window.requestAnimationFrame(stepWheelScroll);
      }
    },
    { passive: false }
  );

  window.addEventListener(
    "touchstart",
    function () {
      cancelScrollAnimations();
    },
    { passive: true }
  );

  window.addEventListener(
    "pointerdown",
    function (event) {
      if (event.target === document.documentElement || event.target === document.body) {
        cancelScrollAnimations();
      }
    },
    { passive: true }
  );

  window.addEventListener("keydown", function (event) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "PageDown" ||
      event.key === "PageUp" ||
      event.key === "Home" ||
      event.key === "End" ||
      event.key === " "
    ) {
      cancelScrollAnimations();
    }
  });

  window.addEventListener("scroll", scheduleChromeSync, { passive: true });
  window.addEventListener("resize", scheduleChromeSync, { passive: true });
  window.addEventListener("load", updateScrollChrome);
  updateScrollChrome();

  function syncStickyOffsets() {
    stickyRaf = 0;
    if (!sections.length) {
      return;
    }
    if (footerEl) {
      var footerH = Math.ceil(footerEl.getBoundingClientRect().height);
      var nextFooter = footerH + "px";
      if (document.documentElement.style.getPropertyValue("--footer-h") !== nextFooter) {
        document.documentElement.style.setProperty("--footer-h", nextFooter);
      }
    }
    var vh = document.documentElement.clientHeight || window.innerHeight;
    var heights = sections.map(function (sec) {
      return sec.getBoundingClientRect().height;
    });

    for (var i = 0; i < sections.length; i++) {
      var sec = sections[i];
      var z = String(i + 1);
      if (sec.style.zIndex !== z) {
        sec.style.zIndex = z;
      }
      var nextTop = heights[i] > vh + 1 ? Math.floor(vh - heights[i]) + "px" : "0px";
      if (sec.style.getPropertyValue("--sticky-top") !== nextTop) {
        sec.style.setProperty("--sticky-top", nextTop);
      }
    }
    scheduleChromeSync();
  }

  function scheduleStickySync() {
    if (!stickyRaf && sections.length) {
      stickyRaf = window.requestAnimationFrame(syncStickyOffsets);
    }
  }

  function getSectionFlowTop(sec) {
    if (!mainEl) {
      return sec.getBoundingClientRect().top + window.scrollY;
    }
    var top = mainEl.getBoundingClientRect().top + window.scrollY;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] === sec) {
        break;
      }
      top += sections[i].getBoundingClientRect().height;
    }
    return top;
  }

  function getUnstuckTop(target) {
    var sec = target.closest ? target.closest("main > section") : null;
    if (!sec) {
      return Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY));
    }
    var secTop = getSectionFlowTop(sec);
    if (target === sec) {
      return Math.max(0, Math.round(secTop));
    }
    var vh = document.documentElement.clientHeight || window.innerHeight;
    var maxWithinSec = Math.max(0, sec.getBoundingClientRect().height - vh);
    var relOffset = target.getBoundingClientRect().top - sec.getBoundingClientRect().top - 24;
    var clampedOffset = Math.max(0, Math.min(maxWithinSec, relOffset));
    return Math.max(0, Math.round(secTop + clampedOffset));
  }

  function isElementCovered(target) {
    var sec = target && target.closest ? target.closest("main > section") : null;
    if (!sec) {
      return false;
    }
    var idx = sections.indexOf(sec);
    if (idx === -1) {
      return false;
    }
    var elRect = target.getBoundingClientRect();
    for (var j = idx + 1; j < sections.length; j++) {
      if (sections[j].getBoundingClientRect().top < elRect.bottom - 4) {
        return true;
      }
    }
    return false;
  }

  function scrollToTarget(target, smooth) {
    animateScrollTo(getUnstuckTop(target), smooth);
  }

  var stickyObserver = null;

  if (sections.length) {
    syncStickyOffsets();
    window.addEventListener("resize", scheduleStickySync, { passive: true });
    window.addEventListener("load", syncStickyOffsets);
    document.addEventListener(
      "toggle",
      function (event) {
        if (mainEl && mainEl.contains(event.target)) {
          syncStickyOffsets();
        }
      },
      true
    );
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleStickySync);
    }
    if (typeof ResizeObserver === "function") {
      stickyObserver = new ResizeObserver(function () {
        if (stickyObserver) {
          syncStickyOffsets();
        }
      });
      stickyObserver.observe(document.documentElement);
      if (footerEl) {
        stickyObserver.observe(footerEl);
      }
      sections.forEach(function (sec) {
        stickyObserver.observe(sec);
      });
    }

    // Intercept same-page hash navigation so sticky sections scroll cleanly into view
    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) {
        return;
      }
      var hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        return;
      }
      var target = document.getElementById(hash.slice(1));
      if (!target || (mainEl && !mainEl.contains(target) && target !== mainEl)) {
        return;
      }
      event.preventDefault();
      scrollToTarget(target, true);
      if (window.location.hash !== hash && window.history && window.history.pushState) {
        window.history.pushState(null, "", hash);
      }
      if (!target.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(target.tagName)) {
        target.setAttribute("tabindex", "-1");
      }
      suppressFocusScroll = true;
      target.focus({ preventScroll: true });
      suppressFocusScroll = false;
    });

    // Reveal covered sticky sections when navigating with Tab / Shift+Tab
    mainEl.addEventListener("focusin", function (event) {
      if (suppressFocusScroll) {
        return;
      }
      if (isElementCovered(event.target)) {
        scrollToTarget(event.target, true);
      }
    });

    // Ensure initial URL hash lands on the uncovered sticky section
    if (window.location.hash && window.location.hash.length > 1) {
      var initialTarget = document.getElementById(window.location.hash.slice(1));
      if (initialTarget && mainEl.contains(initialTarget)) {
        window.requestAnimationFrame(function () {
          syncStickyOffsets();
          scrollToTarget(initialTarget, false);
        });
      }
    }
  }

  // Honest "Coming soon" Chrome Web Store status disclosure as a dismissible bottom-right toast
  var installButtons = document.querySelectorAll("[data-install-trigger]");

  if (installButtons.length) {
    var installToast = document.createElement("div");
    installToast.id = "install-toast";
    installToast.className = "install-toast";
    installToast.setAttribute("role", "status");
    installToast.setAttribute("aria-live", "polite");
    installToast.setAttribute("aria-hidden", "true");
    installToast.hidden = true;

    var toastHead = document.createElement("div");
    toastHead.className = "install-toast-head";

    var toastTitleWrap = document.createElement("div");
    toastTitleWrap.className = "install-toast-title-wrap";

    var toastDot = document.createElement("span");
    toastDot.className = "install-toast-dot";
    toastDot.setAttribute("aria-hidden", "true");

    var toastTitle = document.createElement("strong");
    toastTitle.className = "install-toast-title";
    toastTitle.textContent = "Chrome Web Store listing coming soon.";

    toastTitleWrap.appendChild(toastDot);
    toastTitleWrap.appendChild(toastTitle);

    var toastBody = document.createElement("div");
    toastBody.className = "install-toast-body";

    var toastClose = document.createElement("button");
    toastClose.type = "button";
    toastClose.className = "toast-close";
    toastClose.setAttribute("aria-label", "Dismiss Chrome Web Store notice");

    var closeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    closeSvg.setAttribute("class", "icon-sm");
    closeSvg.setAttribute("viewBox", "0 0 24 24");
    closeSvg.setAttribute("fill", "none");
    closeSvg.setAttribute("stroke", "currentColor");
    closeSvg.setAttribute("stroke-width", "1.75");
    closeSvg.setAttribute("stroke-linecap", "round");
    closeSvg.setAttribute("aria-hidden", "true");
    [
      [6, 6, 18, 18],
      [18, 6, 6, 18]
    ].forEach(function (coords) {
      var ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ln.setAttribute("x1", String(coords[0]));
      ln.setAttribute("y1", String(coords[1]));
      ln.setAttribute("x2", String(coords[2]));
      ln.setAttribute("y2", String(coords[3]));
      closeSvg.appendChild(ln);
    });
    toastClose.appendChild(closeSvg);

    toastHead.appendChild(toastTitleWrap);
    toastHead.appendChild(toastClose);

    installToast.appendChild(toastHead);
    installToast.appendChild(toastBody);

    if (floatingPill && floatingPill.parentNode === document.body) {
      floatingPill.insertAdjacentElement("afterend", installToast);
    } else {
      document.body.appendChild(installToast);
    }

    var toastHideTimer = 0;
    var toastPulseTimer = 0;
    var lastInstallTrigger = null;

    var syncTriggerExpanded = function (expanded) {
      installButtons.forEach(function (btn) {
        btn.setAttribute("aria-expanded", String(expanded));
      });
    };

    var populateToast = function (sourceNotice) {
      toastBody.textContent = "";
      var titleText = "Chrome Web Store listing coming soon.";
      if (sourceNotice && sourceNotice.children.length) {
        Array.prototype.forEach.call(sourceNotice.children, function (child) {
          var cloned = child.cloneNode(true);
          if (cloned.tagName === "P") {
            var lead = cloned.querySelector("strong");
            if (lead && lead.textContent.trim()) {
              titleText = lead.textContent.trim();
              lead.remove();
              if (cloned.firstChild && cloned.firstChild.nodeType === 3) {
                cloned.firstChild.textContent = cloned.firstChild.textContent.replace(/^\s+/, "");
              }
            }
          }
          toastBody.appendChild(cloned);
        });
      } else {
        var fallback = document.createElement("p");
        fallback.textContent = "The store link is not live yet.";
        toastBody.appendChild(fallback);
      }
      toastTitle.textContent = titleText;
    };

    dismissInstallToast = function (restoreFocus) {
      window.clearTimeout(toastHideTimer);
      window.clearTimeout(toastPulseTimer);
      installToast.classList.remove("is-open", "is-retrigger");
      installToast.setAttribute("aria-hidden", "true");
      syncTriggerExpanded(false);
      var finishHide = function () {
        if (!installToast.classList.contains("is-open")) {
          installToast.hidden = true;
        }
      };
      if (prefersReduced()) {
        finishHide();
      } else {
        toastHideTimer = window.setTimeout(finishHide, 210);
      }
      if (restoreFocus && lastInstallTrigger && !lastInstallTrigger.closest("[inert]") && lastInstallTrigger.offsetParent !== null) {
        suppressFocusScroll = true;
        lastInstallTrigger.focus({ preventScroll: true });
        suppressFocusScroll = false;
      }
    };

    var showInstallToast = function (sourceNotice, triggerBtn) {
      var alreadyOpen = installToast.classList.contains("is-open");
      window.clearTimeout(toastHideTimer);
      window.clearTimeout(toastPulseTimer);
      lastInstallTrigger = triggerBtn;
      populateToast(sourceNotice);
      if (pillDrawer && pillDrawer.classList.contains("is-open")) {
        setPillDrawerOpen(false);
      }
      installToast.hidden = false;
      installToast.setAttribute("aria-hidden", "false");
      syncTriggerExpanded(true);

      if (prefersReduced()) {
        installToast.classList.add("is-open");
        return;
      }
      if (alreadyOpen) {
        installToast.classList.add("is-retrigger");
        toastPulseTimer = window.setTimeout(function () {
          installToast.classList.remove("is-retrigger");
        }, 150);
      } else {
        window.requestAnimationFrame(function () {
          installToast.classList.add("is-open");
        });
      }
    };

    installButtons.forEach(function (button) {
      var sourceId = button.getAttribute("aria-controls") || "install-status";
      button.setAttribute("data-notice-source", sourceId);
      button.setAttribute("aria-controls", "install-toast");
      button.addEventListener("click", function () {
        var noticeId = button.getAttribute("data-notice-source") || "install-status";
        var sourceNotice = document.getElementById(noticeId);
        showInstallToast(sourceNotice, button);
      });
    });

    toastClose.addEventListener("click", function (event) {
      dismissInstallToast(event.detail === 0);
    });

    toastBody.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (link) {
        dismissInstallToast(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && installToast.classList.contains("is-open")) {
        dismissInstallToast(true);
      }
    });
  }

  // Interactive hero side-panel preview (role switching, score ring sweep, marker wipe, approve toggle)
  var heroPanel = document.getElementById("hero-panel");
  var roleButtons = document.querySelectorAll("[data-role-key]");
  var modeButtons = document.querySelectorAll("[data-panel-mode]");
  var originalLine = document.querySelector("[data-bullet-original]");
  var editedLine = document.querySelector("[data-bullet-edited]");
  var originalTextEl = document.querySelector("[data-original-text]");
  var editedTextEl = document.querySelector("[data-edited-text]");
  var editedTagEl = document.querySelector("[data-edited-tag]");
  var scoreRingEl = document.querySelector("[data-score-ring]");
  var scoreArcEl = document.querySelector("[data-score-arc]");
  var scoreValueEl = document.querySelector("[data-score-value]");
  var roleTitleEl = document.querySelector("[data-panel-role]");
  var companyEl = document.querySelector("[data-panel-company]");
  var scoreTagEl = document.querySelector("[data-score-tag]");
  var gapsEl = document.querySelector("[data-panel-gaps]");
  var panelFootEl = document.querySelector("[data-panel-foot]");
  var panelStatus = document.querySelector("[data-panel-status]");
  var approveBtn = document.querySelector("[data-panel-approve]");

  if (heroPanel && modeButtons.length && originalLine && editedLine) {
    var RING_CIRC = 188.5;
    var ROLE_DATA = {
      ops: {
        score: 68,
        tone: "amber",
        tag: "Moderate match",
        role: "Operations Analyst",
        company: "Northwind Logistics",
        gaps: "Vendor SLA cadence \u00b7 Weekly KPI summary",
        original: "Managed weekly reports tracking service levels for 12 warehouse vendors and flagged delayed shipments.",
        editedParts: [
          { text: "Tracked weekly vendor SLA performance", mark: true },
          { text: " for 12 warehouse vendors and flagged delayed shipments.", mark: false }
        ]
      },
      support: {
        score: 84,
        tone: "green",
        tag: "Strong match",
        role: "Customer Operations Lead",
        company: "Harbor Freightline",
        gaps: "Quarterly QBR deck formatting",
        original: "Handled daily support escalations for 40 enterprise shipping accounts and trained 4 new coordinators.",
        editedParts: [
          { text: "Resolved daily enterprise escalations", mark: true },
          { text: " for 40 shipping accounts and ", mark: false },
          { text: "onboarded 4 coordinators", mark: true },
          { text: ".", mark: false }
        ]
      },
      planner: {
        score: 46,
        tone: "red",
        tag: "Weak match",
        role: "Supply Chain Planner",
        company: "Alder Rail Co.",
        gaps: "SQL forecasting \u00b7 ERP inventory setup",
        original: "Built monthly carrier delay spreadsheets in Excel and coordinated late-order follow-ups with dispatch.",
        editedParts: [
          { text: "Analyzed monthly carrier delays in Excel", mark: true },
          { text: " and ", mark: false },
          { text: "aligned dispatch follow-ups", mark: true },
          { text: " on late orders.", mark: false }
        ]
      }
    };

    var displayedScore = 68;
    var scoreRaf = 0;
    var currentMode = "edited";
    var isApproved = false;

    function triggerMarkerSweep() {
      if (prefersReduced() || !editedTextEl) {
        return;
      }
      var marks = editedTextEl.querySelectorAll(".changed-word");
      if (!marks.length) {
        return;
      }
      marks.forEach(function (m) {
        m.classList.remove("is-sweeping");
        void m.offsetWidth;
        m.classList.add("is-sweeping");
      });
    }

    function setRingImmediate(score) {
      if (scoreArcEl) {
        scoreArcEl.style.strokeDashoffset = (RING_CIRC * (1 - score / 100)).toFixed(1);
      }
      if (scoreValueEl) {
        scoreValueEl.textContent = score + "%";
      }
      if (scoreRingEl) {
        scoreRingEl.setAttribute("aria-label", "Estimated match score " + score + " percent");
      }
      displayedScore = score;
    }

    function animateScoreTo(targetScore, fromScore) {
      if (scoreRaf) {
        window.cancelAnimationFrame(scoreRaf);
        scoreRaf = 0;
      }
      if (prefersReduced()) {
        setRingImmediate(targetScore);
        return;
      }
      var startVal = typeof fromScore === "number" ? fromScore : displayedScore;
      if (scoreRingEl) {
        scoreRingEl.setAttribute("aria-label", "Estimated match score " + targetScore + " percent");
      }
      if (scoreArcEl) {
        scoreArcEl.style.strokeDashoffset = (RING_CIRC * (1 - targetScore / 100)).toFixed(1);
      }
      var startTime = 0;
      var duration = 480;

      function step(now) {
        if (!startTime) {
          startTime = now;
        }
        var t = Math.min(1, (now - startTime) / duration);
        var eased = 1 - Math.pow(1 - t, 3);
        displayedScore = Math.round(startVal + (targetScore - startVal) * eased);
        if (scoreValueEl) {
          scoreValueEl.textContent = displayedScore + "%";
        }
        if (t < 1) {
          scoreRaf = window.requestAnimationFrame(step);
        } else {
          scoreRaf = 0;
          displayedScore = targetScore;
          if (scoreValueEl) {
            scoreValueEl.textContent = targetScore + "%";
          }
        }
      }

      scoreRaf = window.requestAnimationFrame(step);
    }

    function syncPanelReviewUI() {
      var showEdited = currentMode === "edited";
      modeButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-panel-mode") === currentMode));
      });
      editedLine.classList.toggle("is-active", showEdited);
      originalLine.classList.toggle("is-active", !showEdited);

      if (editedTagEl) {
        editedTagEl.textContent = isApproved ? "After (approved for export)" : "After (awaiting your review)";
      }
      if (approveBtn) {
        approveBtn.setAttribute("aria-pressed", String(isApproved));
        approveBtn.textContent = isApproved ? "Approved" : "Approve line";
      }
      if (panelFootEl) {
        panelFootEl.classList.toggle("is-approved", isApproved);
      }
      if (panelStatus) {
        if (isApproved) {
          panelStatus.textContent = "Approved for resume export.";
        } else if (showEdited) {
          panelStatus.textContent = "Review every word before sending.";
        } else {
          panelStatus.textContent = "Original wording kept verbatim.";
        }
      }
    }

    function applyRole(key) {
      var data = ROLE_DATA[key];
      if (!data) {
        return;
      }
      roleButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-role-key") === key));
      });
      heroPanel.setAttribute("data-tone", data.tone);
      if (roleTitleEl) {
        roleTitleEl.textContent = data.role;
      }
      if (companyEl) {
        companyEl.textContent = data.company;
      }
      if (scoreTagEl) {
        scoreTagEl.textContent = data.tag;
      }
      if (gapsEl) {
        gapsEl.textContent = "";
        var strong = document.createElement("strong");
        strong.textContent = "Likely gaps:";
        gapsEl.appendChild(strong);
        gapsEl.appendChild(document.createTextNode(" " + data.gaps));
      }
      if (originalTextEl) {
        originalTextEl.textContent = data.original;
      }
      if (editedTextEl) {
        editedTextEl.textContent = "";
        data.editedParts.forEach(function (part) {
          if (part.mark) {
            var mark = document.createElement("mark");
            mark.className = "changed-word";
            mark.textContent = part.text;
            editedTextEl.appendChild(mark);
          } else {
            editedTextEl.appendChild(document.createTextNode(part.text));
          }
        });
      }
      isApproved = false;
      currentMode = "edited";
      syncPanelReviewUI();
      animateScoreTo(data.score);
      triggerMarkerSweep();
    }

    roleButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyRole(btn.getAttribute("data-role-key"));
      });
    });

    modeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentMode = btn.getAttribute("data-panel-mode") === "original" ? "original" : "edited";
        if (currentMode === "original") {
          isApproved = false;
        }
        syncPanelReviewUI();
        if (currentMode === "edited") {
          triggerMarkerSweep();
        }
      });
    });

    if (approveBtn) {
      approveBtn.addEventListener("click", function () {
        isApproved = !isApproved;
        if (isApproved && currentMode !== "edited") {
          currentMode = "edited";
          triggerMarkerSweep();
        }
        syncPanelReviewUI();
      });
    }

    // One authored hero entrance sequence on first paint
    if (!prefersReduced()) {
      heroPanel.classList.add("is-entering");
      if (scoreArcEl) {
        scoreArcEl.style.strokeDashoffset = String(RING_CIRC);
      }
      if (scoreValueEl) {
        scoreValueEl.textContent = "0%";
      }
      displayedScore = 0;
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          animateScoreTo(68, 0);
          triggerMarkerSweep();
        });
      });
    }
  }
})();
