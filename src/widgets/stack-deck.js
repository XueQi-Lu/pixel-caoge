/* StackDeck — native, dependency-free. */
(function (w) {
  "use strict";

  var seq = 0;

  function pad(n) {
    return ("0" + n).slice(-2);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function attr(card, name) {
    var value = card.getAttribute(name);
    return value == null ? "" : String(value).trim();
  }

  function avatarSrc(value) {
    return /^(https?:\/\/|\/|\.\/|\.\.\/|data:image\/)/i.test(value) ? esc(value) : "";
  }

  function stat(label, value) {
    label = esc(label);
    value = Math.max(0, Math.min(100, value));
    return '<div class="dk-stat"><div class="dk-stat-head"><span>' + label +
      '</span><span class="dk-stat-val">' + ("00" + value).slice(-3) +
      '</span></div><div class="dk-track" role="progressbar" aria-label="' + label +
      '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value +
      '"><i class="dk-fill" style="width:' + value + '%;opacity:' + (value / 100) + '"></i></div></div>';
  }

  function placeholder() {
    return '<svg class="dk-ph" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="36" r="15" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="2"/>' +
      '<path d="M23 86c2-16 13-24 27-24s25 8 27 24" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="2"/>' +
      '<path d="M39 36h22" stroke="rgba(255,255,255,.22)" stroke-width="2"/></svg>';
  }

  function titleOf(card, i) {
    var name = attr(card, "data-name") || "Player " + pad(i + 1);
    var cls = attr(card, "data-class");
    return cls ? name + " — " + cls : name;
  }

  function buildFace(card, i, total) {
    if (card.querySelector(".dk-body")) return;

    var name = attr(card, "data-name") || "Player " + pad(i + 1);
    var handle = attr(card, "data-handle");
    var cls = attr(card, "data-class");
    var level = attr(card, "data-level") || "01";
    var hp = parseInt(attr(card, "data-hp"), 10);
    var mp = parseInt(attr(card, "data-mp"), 10);
    var xp = parseInt(attr(card, "data-xp"), 10);
    // 三条进度条的名称默认 HP/MP/XP；角色卡用它换成有出处的属性名（如 生计/谨慎/胆气）。
    var statLabels = (attr(card, "data-stat-labels") || "HP,MP,XP").split(",");
    var status = attr(card, "data-status") || "OPEN TO CO-OP";
    var location = attr(card, "data-location") || "REMOTE / CN";
    var file = attr(card, "data-file") || "player_card.exe";
    var id = attr(card, "data-id") || ("000" + (i + 1)).slice(-4);
    var badge = attr(card, "data-badge") || "READY";
    var avatar = avatarSrc(attr(card, "data-avatar"));

    if (isNaN(hp)) hp = 100;
    if (isNaN(mp)) mp = 78;
    if (isNaN(xp)) xp = 64;

    card.innerHTML =
      '<div class="dk-bar"><span class="dk-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="dk-title">' + esc(file) + "</span>" +
      '<span class="dk-count">' + pad(i + 1) + " / " + pad(total) + "</span></div>" +
      '<div class="dk-body"><div class="dk-photo">' +
      '<span class="dk-id">ID: ' + esc(id) + "</span>" +
      (avatar
        ? '<img src="' + avatar + '" alt="' + esc(name) + ' avatar" draggable="false" decoding="async"' +
          // 第一张卡就在首屏，lazy 会让它变成延后加载的 LCP 候选。
          (i === 0 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"') +
          ">"
        : placeholder()) +
      '<span class="dk-badge">' + esc(badge) + "</span></div>" +
      '<div class="dk-idrow"><div class="dk-idmain"><p class="dk-name">' + esc(name) + "</p>" +
      (handle ? '<p class="dk-handle">' + esc(handle) + "</p>" : "") + "</div>" +
      '<span class="dk-level">LV.' + esc(level) + "</span></div>" +
      (cls ? '<p class="dk-class">CLASS // <span>' + esc(cls) + "</span></p>" : "") +
      '<div class="dk-stats">' + stat(statLabels[0] || "HP", hp) + stat(statLabels[1] || "MP", mp) + stat(statLabels[2] || "XP", xp) + "</div>" +
      '<div class="dk-status"><span class="dk-state"><i class="dk-status-dot" aria-hidden="true"></i>' +
      esc(status) + "</span>" +
      (location ? '<span class="dk-loc">' + esc(location) + "</span>" : "") +
      "</div></div>";

    var img = card.querySelector(".dk-photo img");
    if (img) {
      img.addEventListener("error", function () {
        img.insertAdjacentHTML("beforebegin", placeholder());
        img.remove();
      });
    }
  }

  function init(el) {
    if (!el || el.dataset.dkReady) return null;
    var cards = [].slice.call(el.querySelectorAll(".dk-card"));
    if (!cards.length) return null;

    var total = cards.length;
    cards.forEach(function (card, i) {
      buildFace(card, i, total);
      card.setAttribute("role", "group");
      card.setAttribute("aria-roledescription", "slide");
      card.setAttribute("aria-label", (i + 1) + " of " + total + ": " + titleOf(card, i));
    });

    var order = cards.slice();
    var busy = false;
    var drag = null;
    var swallow = false;
    var timer = 0;
    var reduce = !!(w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches);

    var stage = document.createElement("div");
    stage.className = "dk-stage";
    stage.tabIndex = 0;
    stage.setAttribute("role", "group");
    stage.setAttribute("aria-label", el.getAttribute("data-label") || "Card stack");
    cards.forEach(function (card) { stage.appendChild(card); });
    el.insertBefore(stage, el.firstChild);

    var foot = document.createElement("div");
    foot.className = "dk-foot";
    foot.innerHTML =
      '<button type="button" class="dk-nav" aria-label="Previous card">←</button>' +
      '<div class="dk-dots-nav" role="group" aria-label="Choose card"></div>' +
      '<button type="button" class="dk-nav" aria-label="Next card">→</button>';
    el.appendChild(foot);
    var prevBtn = foot.querySelector('[aria-label="Previous card"]');
    var nextBtn = foot.querySelector('[aria-label="Next card"]');
    var dots = foot.querySelector(".dk-dots-nav");

    var dotNodes = cards.map(function (card, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dk-dot";
      dot.setAttribute("aria-label", "Show card " + (index + 1) + ": " + titleOf(card, index));
      dot.addEventListener("click", function () { go(card); });
      dots.appendChild(dot);
      return dot;
    });

    var live = document.createElement("p");
    live.className = "dk-live";
    live.id = "dk-live-" + (++seq);
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    el.appendChild(live);

    el.classList.add("dk-ready");
    el.dataset.dkReady = "1";
    el.setAttribute("role", "region");
    el.setAttribute("aria-roledescription", "carousel");
    if (!el.getAttribute("aria-label")) {
      el.setAttribute("aria-label", el.getAttribute("data-label") || "Player card deck");
    }

    var many = total > 1;
    prevBtn.disabled = nextBtn.disabled = !many;
    if (!many) dots.hidden = true;

    function depth(index) {
      return Math.min(index, 2);
    }

    function render(speak) {
      var active = cards.indexOf(order[0]);
      order.forEach(function (card, index) {
        card.style.setProperty("--i", depth(index));
        card.classList.toggle("is-current", index === 0);
        card.setAttribute("aria-hidden", index ? "true" : "false");
        if (index) card.setAttribute("inert", "");
        else card.removeAttribute("inert");
      });
      dotNodes.forEach(function (dot, index) {
        dot.setAttribute("aria-current", index === active ? "true" : "false");
      });
      if (speak) {
        live.textContent = "Card " + (active + 1) + " of " + total + ": " + titleOf(order[0], active);
      }
    }

    function next() {
      if (busy || !many) return;
      if (reduce) {
        order.push(order.shift());
        render(true);
        return;
      }
      busy = true;
      var card = order.shift();
      order.push(card);
      card.classList.add("is-out");
      render(true);
      timer = setTimeout(function () {
        card.style.transition = "none";
        card.classList.remove("is-out");
        card.style.setProperty("--i", depth(order.length - 1));
        void card.offsetWidth;
        card.style.transition = "";
        busy = false;
        render(false);
      }, 460);
    }

    function prev() {
      if (busy || !many) return;
      if (reduce) {
        order.unshift(order.pop());
        render(true);
        return;
      }
      busy = true;
      var card = order.pop();
      order.unshift(card);
      card.classList.add("is-in");
      render(true);
      void card.offsetWidth;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.classList.remove("is-in");
        });
      });
      timer = setTimeout(function () {
        card.classList.remove("is-in");
        busy = false;
      }, 460);
    }

    function go(card) {
      if (busy || !many || card === order[0]) return;
      var index = order.indexOf(card);
      if (index < 1) return;
      order = order.slice(index).concat(order.slice(0, index));
      render(true);
      if (!reduce) {
        busy = true;
        timer = setTimeout(function () { busy = false; }, 420);
      }
    }

    function onDown(event) {
      if (busy || !many || event.button !== 0 || event.target.closest("a, button, input, textarea, select")) return;
      var card = event.target.closest(".dk-card");
      if (card !== order[0]) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, time: Date.now(), card: card, moved: false };
      card.classList.add("is-dragging");
      try { card.setPointerCapture(event.pointerId); } catch (error) {}
    }

    function onMove(event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = event.clientX - drag.x;
      var dy = event.clientY - drag.y;
      if (Math.abs(dx) > 6) drag.moved = true;
      drag.card.style.transform =
        "translate3d(" + dx + "px," + dy * 0.22 + "px,0) rotate(" + dx * 0.035 + "deg)";
    }

    function onUp(event) {
      if (!drag || event.pointerId !== drag.id) return;
      var dx = event.clientX - drag.x;
      var elapsed = Math.max(Date.now() - drag.time, 1);
      var card = drag.card;
      var wasDrag = drag.moved || Math.abs(dx) > 8;
      var cancelled = event.type === "pointercancel";
      drag = null;
      card.classList.remove("is-dragging");
      card.style.transform = "";
      try { card.releasePointerCapture(event.pointerId); } catch (error) {}
      if (wasDrag) {
        swallow = true;
        setTimeout(function () { swallow = false; }, 220);
      }
      if (cancelled) return;
      var flick = Math.abs(dx) / elapsed > 0.45 && Math.abs(dx) > 24;
      if (dx < -56 || (flick && dx < 0)) next();
      else if (dx > 56 || (flick && dx > 0)) prev();
    }

    function onClick(event) {
      if (swallow) {
        swallow = false;
        event.preventDefault();
        return;
      }
      if (event.target.closest("a, button, input, textarea, select")) return;
      if (event.target.closest(".dk-card") === order[0]) next();
    }

    function onKey(event) {
      var key = event.key;
      if (event.target.closest("a, input, textarea, select")) return;
      if ((key === " " || key === "Enter") && event.target.closest("button")) return;
      if (key === "ArrowRight" || key === " ") {
        event.preventDefault();
        next();
      } else if (key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    }

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("click", onClick);
    el.addEventListener("keydown", onKey);
    prevBtn.addEventListener("click", prev);
    nextBtn.addEventListener("click", next);
    render(false);

    return {
      next: next,
      prev: prev,
      goTo: function (i) {
        if (typeof i === "number") go(cards[i]);
      },
      destroy: function () {
        clearTimeout(timer);
        cards.forEach(function (card) {
          card.removeAttribute("inert");
          card.removeAttribute("aria-hidden");
          card.removeAttribute("role");
          card.removeAttribute("aria-roledescription");
          card.removeAttribute("aria-label");
          card.classList.remove("is-current", "is-out", "is-in", "is-dragging");
          card.style.removeProperty("--i");
          card.style.removeProperty("transform");
          card.style.removeProperty("transition");
          el.insertBefore(card, stage);
        });
        stage.remove();
        foot.remove();
        live.remove();
        el.classList.remove("dk-ready");
        delete el.dataset.dkReady;
        el.removeAttribute("role");
        el.removeAttribute("aria-roledescription");
        el.removeAttribute("aria-label");
        drag = null;
      }
    };
  }

  w.StackDeck = { init: init };

  function autoInit() {
    [].forEach.call(document.querySelectorAll("[data-card-deck]"), init);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoInit);
  else autoInit();
})(window);
