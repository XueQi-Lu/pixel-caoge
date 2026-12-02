/* ScrollProgress — native, dependency-free. */
(function (global) {
  "use strict";

  function init(options) {
    options = options || {};
    var bar = document.createElement("div");
    var fill = document.createElement("span");
    var frame = 0;

    bar.className = "sp-bar";
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-label", options.label || "Page scroll progress");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    bar.setAttribute("aria-valuenow", "0");
    fill.className = "sp-fill";
    bar.appendChild(fill);
    document.body.appendChild(bar);

    function update() {
      frame = 0;
      var doc = document.documentElement;
      var max = doc.scrollHeight - global.innerHeight;
      var y = global.scrollY || doc.scrollTop || 0;
      var percent = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      var rounded = Math.round(percent);
      fill.style.width = percent + "%";
      bar.setAttribute("aria-valuenow", String(rounded));
      bar.setAttribute("aria-valuetext", rounded + "% scrolled");
    }

    function requestUpdate() {
      if (!frame) frame = global.requestAnimationFrame(update);
    }

    global.addEventListener("scroll", requestUpdate, { passive: true });
    global.addEventListener("resize", requestUpdate);
    update();

    return {
      update: update,
      destroy: function () {
        global.removeEventListener("scroll", requestUpdate);
        global.removeEventListener("resize", requestUpdate);
        if (frame) global.cancelAnimationFrame(frame);
        bar.remove();
      }
    };
  }

  global.ScrollProgress = { init: init };

  function autoInit() {
    if (document.body && document.body.hasAttribute("data-scroll-progress")) init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoInit);
  } else {
    autoInit();
  }
})(window);
