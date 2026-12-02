/* Typewriter — native, dependency-free. */
(function (global) {
  "use strict";

  function linesFrom(el, options) {
    if (options.lines && options.lines.length) return options.lines.slice();
    var raw = el.getAttribute("data-lines");
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      } catch (error) {
        return raw.split("|").map(function (line) { return line.trim(); });
      }
    }
    return [el.textContent.trim()];
  }

  function mount(el, options) {
    options = options || {};
    var lines = linesFrom(el, options);
    var speed = Number(options.speed || el.getAttribute("data-speed")) || 55;
    var pause = Number(options.pause || el.getAttribute("data-pause")) || 1600;
    var eraseSpeed = Number(options.erase) || 26;
    var loop = options.loop !== false;
    var media = global.matchMedia ? global.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var text = document.createElement("span");
    var cursor = document.createElement("span");
    var timer = 0;
    var index = 0;
    var position = 0;
    var deleting = false;
    var stopped = false;

    text.className = "tw-text";
    text.setAttribute("aria-hidden", "true");
    cursor.className = "tw-cursor";
    cursor.setAttribute("aria-hidden", "true");
    el.textContent = "";
    el.appendChild(text);
    el.appendChild(cursor);
    el.setAttribute("aria-label", lines[0] || "");

    function reduced() {
      return !!(media && media.matches);
    }

    function schedule(delay) {
      clearTimeout(timer);
      timer = setTimeout(tick, delay);
    }

    function tick() {
      if (stopped) return;
      var line = lines[index] || "";
      if (reduced()) {
        text.textContent = lines[0] || "";
        return;
      }
      if (!deleting) {
        position += 1;
        text.textContent = line.slice(0, position);
        if (position >= line.length) {
          if (!loop || lines.length < 2) return;
          deleting = true;
          schedule(pause);
          return;
        }
        schedule(speed);
      } else {
        position -= 1;
        text.textContent = line.slice(0, position);
        if (position <= 0) {
          deleting = false;
          index = (index + 1) % lines.length;
          el.setAttribute("aria-label", lines[index] || "");
          schedule(360);
          return;
        }
        schedule(eraseSpeed);
      }
    }

    function onMotionChange() {
      stopped = false;
      clearTimeout(timer);
      position = 0;
      deleting = false;
      text.textContent = "";
      if (reduced()) {
        text.textContent = lines[0] || "";
      } else {
        schedule(120);
      }
    }

    if (media && media.addEventListener) media.addEventListener("change", onMotionChange);

    if (reduced()) {
      text.textContent = lines[0] || "";
    } else {
      schedule(280);
    }

    return {
      destroy: function () {
        stopped = true;
        clearTimeout(timer);
        if (media && media.removeEventListener) media.removeEventListener("change", onMotionChange);
      },
      next: function () {
        if (lines.length < 2) return;
        clearTimeout(timer);
        index = (index + 1) % lines.length;
        position = 0;
        deleting = false;
        text.textContent = "";
        el.setAttribute("aria-label", lines[index] || "");
        schedule(120);
      }
    };
  }

  global.Typewriter = { mount: mount };

  function autoInit() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-typewriter]"), function (el) {
      if (!el.dataset.twReady) {
        el.dataset.twReady = "1";
        mount(el);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoInit);
  } else {
    autoInit();
  }
})(window);
