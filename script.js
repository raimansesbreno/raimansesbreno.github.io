/* Renders the page from content.js. You shouldn't need to edit this file. */
(function () {
  "use strict";

  var S = window.SITE || {};
  var projects = Array.isArray(S.projects) ? S.projects : [];

  /* ---------- tiny helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  // where an element starts on the page, ignoring any scroll effect that is moving it on screen right now
  function docTop(el) { var y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; }

  // h("div", {class: "x"}, "text", childNode, [more]) → element
  function h(tag, props) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(node, arguments[i]);
    return node;
  }
  function append(parent, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(parent, c); }); return; }
    parent.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
  }
  function has(v) { return v !== null && v !== undefined && String(v).trim() !== ""; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function initials(text) {
    // first letters of the first two real words ("Inventory & Operations" → "IO")
    return String(text).split(/\s+/).filter(function (w) { return /^[A-Za-z0-9]/.test(w); })
      .slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  // the little square beside your name: your face (avatar in content.js) in a lime frame, or your
  // initials when there's no picture (or it can't be loaded)
  function fillMark(el) {
    if (!el) return el;
    var letters = initials(S.name || "Your Name");
    el.textContent = letters;
    if (!has(S.avatar)) return el;
    el.textContent = "";
    el.classList.add("has-photo");
    el.appendChild(h("img", { src: S.avatar, alt: "", decoding: "async", onerror: function () {
      el.classList.remove("has-photo");
      el.textContent = letters;
    } }));
    return el;
  }
  // Text with *stars* around words → those words in italic accent color.
  function setRich(node, text) {
    node.textContent = "";
    String(text || "").split(/(\*[^*]+\*)/).forEach(function (part) {
      if (/^\*[^*]+\*$/.test(part)) node.appendChild(h("em", null, part.slice(1, -1)));
      else if (part) node.appendChild(document.createTextNode(part));
    });
  }

  // the two lights behind each project's screenshot (top left, bottom right), one pair per project in turn
  var TINTS = [
    ["rgba(205, 244, 100, .30)", "rgba(96, 112, 255, .30)"],  // lime + blue
    ["rgba(74, 222, 128, .26)", "rgba(205, 244, 100, .20)"],  // green + lime
    ["rgba(150, 110, 255, .32)", "rgba(80, 200, 255, .22)"],  // violet + sky
    ["rgba(255, 170, 80, .26)", "rgba(205, 244, 100, .18)"],  // amber + lime
    ["rgba(80, 200, 255, .26)", "rgba(150, 110, 255, .24)"],  // sky + violet
  ];
  var hoverable = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // the lime edge of a card follows the mouse (style.css uses --mx / --my)
  function edgeGlow(el) {
    if (!hoverable) return;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty("--mx", Math.round(e.clientX - r.left) + "px");
      el.style.setProperty("--my", Math.round(e.clientY - r.top) + "px");
    });
    el.addEventListener("pointerleave", function () { el.style.removeProperty("--mx"); el.style.removeProperty("--my"); });
  }

  var ICONS = {
    web: '<path d="M3 5h18v14H3z"/><path d="M3 9h18"/><circle cx="6" cy="7" r=".6"/><circle cx="8.2" cy="7" r=".6"/>',
    automation: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3.2"/>',
    data: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    support: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    mobile: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    design: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.9 1.2-1.8-.5-1-.1-2.2 1.1-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="8" r="1"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    down: '<path d="M12 5v14M6.5 13.5 12 19l5.5-5.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>',
    // contact form
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.8 6.8 8.2 6 8.2-6"/>',
    sheet: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M4 9.5h16M4 14.5h16M10 4v16"/>',
    chat: '<path d="M20.5 11.6a8.1 8.1 0 0 1-11.9 7.2L3.5 20l1.3-4.6A8.1 8.1 0 1 1 20.5 11.6z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    plan: '<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M9 3.5h6v2.5H9z"/><path d="m8.8 13 2.3 2.3 4.2-4.5"/>',
    send: '<path d="M21 3 10.2 13.8"/><path d="M21 3 14.4 21l-4.2-7.2L3 9.6z"/>',
    check: '<path d="m5.5 12.5 4.2 4.2 8.8-9.4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>',
  };
  function icon(name) {
    // parsed through innerHTML so the browser creates a real SVG element
    var wrap = document.createElement("span");
    wrap.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.web) + "</svg>";
    return wrap.firstChild;
  }
  // the logos of the places clients can find you (from Simple Icons, free to use), each with its own color
  var BRANDS = {
    github: { label: "GitHub", color: "#f4f4f5", d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
    linkedin: { label: "LinkedIn", color: "#0a66c2", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
    facebook: { label: "Facebook", color: "#0866ff", d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
    whatsapp: { label: "WhatsApp", color: "#25d366", d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" },
    viber: { label: "Viber", color: "#7360f2", d: "M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.776 6.12 20.36h.003l-.004 2.416s-.037.977.61 1.177c.777.242 1.234-.5 1.98-1.302.407-.44.972-1.084 1.397-1.58 3.85.326 6.812-.416 7.15-.525.776-.252 5.176-.816 5.892-6.657.74-6.02-.36-9.83-2.34-11.546-.596-.55-3.006-2.3-8.375-2.323 0 0-.395-.025-1.037-.017zm.058 1.693c.545-.004.88.017.88.017 4.542.02 6.717 1.388 7.222 1.846 1.675 1.435 2.53 4.868 1.906 9.897v.002c-.604 4.878-4.174 5.184-4.832 5.395-.28.09-2.882.737-6.153.524 0 0-2.436 2.94-3.197 3.704-.12.12-.26.167-.352.144-.13-.033-.166-.188-.165-.414l.02-4.018c-4.762-1.32-4.485-6.292-4.43-8.895.054-2.604.543-4.738 1.996-6.173 1.96-1.773 5.474-2.018 7.11-2.04zm.38 2.602c-.167 0-.303.135-.304.302 0 .167.133.303.3.305 1.624.01 2.946.537 4.028 1.592 1.073 1.046 1.62 2.468 1.633 4.334.002.167.14.3.307.3.166-.002.3-.138.3-.304-.014-1.984-.618-3.596-1.816-4.764-1.19-1.16-2.692-1.753-4.447-1.765zm-3.96.695c-.19-.032-.4.005-.616.117l-.01.002c-.43.247-.816.562-1.146.932-.002.004-.006.004-.008.008-.267.323-.42.638-.46.948-.008.046-.01.093-.007.14 0 .136.022.27.065.4l.013.01c.135.48.473 1.276 1.205 2.604.42.768.903 1.5 1.446 2.186.27.344.56.673.87.984l.132.132c.31.308.64.6.984.87.686.543 1.418 1.027 2.186 1.447 1.328.733 2.126 1.07 2.604 1.206l.01.014c.13.042.265.064.402.063.046.002.092 0 .138-.008.31-.036.627-.19.948-.46.004 0 .003-.002.008-.005.37-.33.683-.72.93-1.148l.003-.01c.225-.432.15-.842-.18-1.12-.004 0-.698-.58-1.037-.83-.36-.255-.73-.492-1.113-.71-.51-.285-1.032-.106-1.248.174l-.447.564c-.23.283-.657.246-.657.246-3.12-.796-3.955-3.955-3.955-3.955s-.037-.426.248-.656l.563-.448c.277-.215.456-.737.17-1.248-.217-.383-.454-.756-.71-1.115-.25-.34-.826-1.033-.83-1.035-.137-.165-.31-.265-.502-.297zm4.49.88c-.158.002-.29.124-.3.282-.01.167.115.312.282.324 1.16.085 2.017.466 2.645 1.15.63.688.93 1.524.906 2.57-.002.168.13.306.3.31.166.003.305-.13.31-.297.025-1.175-.334-2.193-1.067-2.994-.74-.81-1.777-1.253-3.05-1.346h-.024zm.463 1.63c-.16.002-.29.127-.3.287-.008.167.12.31.288.32.523.028.875.175 1.113.422.24.245.388.62.416 1.164.01.167.15.295.318.287.167-.008.295-.15.287-.317-.03-.644-.215-1.178-.58-1.557-.367-.378-.893-.574-1.52-.607h-.018z" },
    wechat: { label: "WeChat", color: "#07c160", d: "M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" },
  };
  function brand(name) {
    var wrap = document.createElement("span");
    wrap.innerHTML = '<svg class="brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + BRANDS[name].d + '"/></svg>';
    return wrap.firstChild;
  }

  /* ---------- simple text bindings ---------- */
  var binds = {
    name: S.name || "Your Name",
    tagline: S.tagline,
    contactText: S.contactText,
    servicesIntro: S.servicesIntro,
    servicesCta: S.servicesCta,
    servicesCtaButton: S.servicesCtaButton,
  };
  $all("[data-bind]").forEach(function (node) {
    var key = node.getAttribute("data-bind");
    if (key === "availability") {
      if (has(S.availability)) node.lastElementChild.textContent = S.availability;
      else node.remove();
      return;
    }
    if (has(binds[key])) node.textContent = binds[key];
    else node.remove();
  });
  // nothing left above the headline (no availability badge): drop the empty row so it leaves no gap
  var heroTop = $(".hero-top");
  if (heroTop && !heroTop.children.length) heroTop.remove();
  if (document.title.indexOf("Your Name") === 0 && has(S.name)) document.title = S.name + " — Portfolio";
  $("#year").textContent = new Date().getFullYear();

  setRich($("#headline"), S.headline || "I build things for the web.");
  setRich($("#contact-title"), S.contactHeadline || "Let's make something *lovely* together.");
  fillMark($("#brand-mark"));
  var heroWork = $("#hero-work");
  if (heroWork) heroWork.appendChild(icon("down"));

  /* ---------- Home: your screenshots floating in 3D under the headline ----------
     A big browser window in front, a second one behind it, a phone and a couple of little notes
     (heroShots and heroNotes in content.js; without them, the projects' own screenshots are used). */
  var heroVisual = $("#hero-visual");
  (function buildHeroVisual() {
    var picks = S.heroShots || {};
    var withShots = projects.map(function (p) {
      var g = Array.isArray(p.gallery) ? p.gallery : [];
      return has(p.image) ? p.image : (g[0] && (g[0].src || g[0])) || "";
    }).filter(has);
    var phoneFallback = "";
    projects.forEach(function (p) {
      var m = Array.isArray(p.mobileGallery) ? p.mobileGallery : [];
      if (!phoneFallback && m[0]) phoneFallback = m[0].src || m[0];
    });
    var main = has(picks.main) ? picks.main : withShots[0];
    var back = has(picks.back) ? picks.back : withShots[1];
    var phone = has(picks.phone) ? picks.phone : phoneFallback;
    if (!has(main)) { heroVisual.remove(); heroVisual = null; return; }
    function win(cls, src, first) {
      return h("figure", { class: "hv-win " + cls },
        h("div", { class: "hv-bar" }, h("i"), h("i"), h("i"), h("span")),
        h("img", { src: src, alt: "", decoding: "async", fetchpriority: first ? "high" : null }));
    }
    var notes = (Array.isArray(S.heroNotes) ? S.heroNotes : []).filter(function (n) { return n && has(n.title); })
      .slice(0, 2).map(function (n, k) {
        return h("div", { class: "hv-note hv-note-" + k },
          h("span", { class: "hv-note-icon" }, icon(n.icon || "check")),
          h("div", null, h("b", null, n.title), has(n.text) ? h("small", null, n.text) : null));
      });
    heroVisual.appendChild(h("div", { class: "hv-enter" },
      h("div", { class: "hv-scene" },
        h("div", { class: "hv-glow" }),
        has(back) ? win("hv-back", back) : null,
        win("hv-main", main, true),
        has(phone) ? h("figure", { class: "hv-phone" }, h("img", { src: phone, alt: "", decoding: "async" })) : null,
        notes)));
  })();

  // your tools (skills in content.js): a plain list, or groups like { "Code": [...], "Editing": [...] }
  var skillGroups = (Array.isArray(S.skills) ? [{ name: "", items: S.skills }]
    : Object.keys(S.skills || {}).map(function (k) { return { name: k, items: S.skills[k] }; }))
    .map(function (g) { return { name: g.name, items: (Array.isArray(g.items) ? g.items : []).filter(has) }; })
    .filter(function (g) { return g.items.length; });
  var allSkills = [].concat.apply([], skillGroups.map(function (g) { return g.items; }));

  /* ---------- scrolling ribbon ---------- */
  var ribbonWords = (Array.isArray(S.marquee) && S.marquee.length) ? S.marquee : allSkills;
  var marquee = $("#marquee");
  if (ribbonWords.length) {
    var half = [];
    while (half.length < 10) half = half.concat(ribbonWords);
    half.concat(half).forEach(function (w) {
      marquee.appendChild(h("span", { class: "marquee-item" }, w, h("span", { class: "star" }, "✦")));
    });
  } else {
    marquee.parentNode.remove();
  }

  /* ---------- stats (counted from your content, so they stay accurate) ---------- */
  var techs = {};
  projects.forEach(function (p) { (p.tags || []).forEach(function (t) { techs[t] = 1; }); });
  var stats = [];
  if (S.yearsExperience) stats.push([S.yearsExperience + "+", "Years of experience"]);
  stats.push([projects.length, projects.length === 1 ? "Project showcased" : "Projects showcased"]);
  if (Object.keys(techs).length) stats.push([Object.keys(techs).length, "Tools & technologies"]);
  var statsEl = $("#stats");
  stats.forEach(function (s) {
    statsEl.appendChild(h("div", { class: "stat" }, h("dt", null, s[1]), h("dd", null, String(s[0]))));
  });

  /* ---------- projects ---------- */
  var grid = $("#projects");
  var filtersEl = $("#filters");
  var current = "All";

  function pastel(i) { // the project's pair of lights, for its cover and its gallery
    var c = TINTS[i % TINTS.length];
    return "--c1:" + c[0] + ";--c2:" + c[1];
  }

  // a list of screenshots as [{ src, caption }]; plain "images/x.png" strings work too
  function shotList(list) {
    return (Array.isArray(list) ? list : []).map(function (s) {
      return typeof s === "string" ? { src: s, caption: "" } : (s || {});
    }).filter(function (s) { return has(s.src); });
  }
  // a project's screenshot sets: the web version (gallery) and the phone version (mobileGallery)
  function shotSets(p) {
    return [
      { kind: "web", label: "Web", shots: shotList(p.gallery) },
      { kind: "mobile", label: "Mobile", shots: shotList(p.mobileGallery) },
    ].filter(function (set) { return set.shots.length; });
  }
  function shotCount(p) {
    return shotSets(p).reduce(function (n, set) { return n + set.shots.length; }, 0);
  }

  function cover(p, i, big) {
    var tags = has(p.category) ? h("span", { class: "cover-tag" }, p.category) : null;
    if (has(p.image)) {
      // the screenshot sits in a small browser window on a glowing background, so nothing gets cropped
      // (.shot-par is what drifts a little as the page scrolls, for depth)
      return h("div", { class: "cover cover-ph cover-shot", style: pastel(i) },
        h("div", { class: "shot-par" }, h("div", { class: "shot" },
          h("span", { class: "shot-bar", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
          h("img", { src: p.image, alt: "Screenshot of " + p.title, loading: big ? "eager" : "lazy" }))),
        tags);
    }
    return h("div", { class: "cover cover-ph", style: pastel(i) },
      h("span", { class: "cover-initials", "aria-hidden": "true" }, initials(p.title)), tags);
  }

  function sampleBadge(p) {
    return p.sample ? h("span", { class: "sample", title: "Replace this sample in content.js" }, "Sample") : null;
  }

  function card(p, i) {
    var metaText = [p.year, p.client].filter(has).join(" · ");
    var shots = shotCount(p);
    var el = h("article", { class: "card reveal" + (p.featured ? " card-featured" : "") },
      h("div", { class: "card-inner" },
      cover(p, i),
      h("div", { class: "card-body" },
        h("div", { class: "card-meta" }, h("span", null, metaText), sampleBadge(p)),
        h("h3", null,
          h("button", { type: "button", class: "card-link", onclick: function () { openProject(i); } }, p.title)),
        has(p.summary) ? h("p", null, p.summary) : null,
        (p.tags && p.tags.length) ? h("ul", { class: "chips chips-sm", "aria-label": "Technologies" },
          p.tags.slice(0, 4).map(function (t) { return h("li", null, t); })) : null,
        h("span", { class: "card-more", "aria-hidden": "true" },
          shots > 1 ? "View project & " + shots + " screenshots" : "View project", icon("arrow"))
      ))
    );
    edgeGlow(el);
    return el;
  }

  function renderProjects() {
    grid.textContent = "";
    var shown = 0;
    projects.forEach(function (p, i) {
      if (current !== "All" && p.category !== current) return;
      grid.appendChild(card(p, i));
      shown++;
    });
    if (!shown) grid.appendChild(h("p", { class: "empty" }, "No projects here yet."));
    observeReveals();
    if (dotsEl) { grid.scrollLeft = 0; buildDots(); } // phone swipe dots (set up further down)
  }

  var categories = ["All"];
  projects.forEach(function (p) { if (has(p.category) && categories.indexOf(p.category) < 0) categories.push(p.category); });
  // filter buttons appear once there are enough projects for them to be useful
  if (categories.length > 2 && projects.length >= 4) {
    categories.forEach(function (c) {
      var count = c === "All" ? projects.length : projects.filter(function (p) { return p.category === c; }).length;
      filtersEl.appendChild(h("button", {
        type: "button", class: "filter", "aria-pressed": String(c === current), "data-cat": c,
        onclick: function () {
          current = c;
          $all(".filter", filtersEl).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === c)); });
          renderProjects();
        },
      }, c, h("span", { class: "filter-count" }, String(count))));
    });
  } else {
    filtersEl.remove();
  }
  renderProjects();

  /* ---------- screenshot gallery (in the project popup, and full screen) ---------- */
  var noMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // the section entrances in style.css only hide things when motion is welcome
  if (!noMotion) document.documentElement.classList.add("anim");
  function isArrow(e) { return e.key === "ArrowLeft" || e.key === "ArrowRight"; }

  // opts: thumbs (show the thumbnail strip), zoom(n) (tap a screenshot to see it full screen), style,
  //       kind ("web" or "mobile": tall phone screenshots get a taller frame and phone-shaped corners)
  function gallery(shots, title, opts) {
    var idx = 0, ticking = false;
    var slides = shots.map(function (s, n) {
      var img = h("img", { src: s.src, alt: s.caption || "Screenshot " + (n + 1) + " of " + title,
        loading: n ? "lazy" : "eager", draggable: "false" });
      return opts.zoom
        ? h("button", { type: "button", class: "g-slide", "aria-label": "Screenshot " + (n + 1) + ", view full screen",
            onclick: function () { opts.zoom(n); } }, img)
        : h("div", { class: "g-slide" }, img);
    });
    var track = h("div", { class: "g-track" }, slides);
    var prev = h("button", { type: "button", class: "g-nav g-prev", "aria-label": "Previous screenshot",
      onclick: function () { go(idx - 1, true); } }, icon("prev"));
    var next = h("button", { type: "button", class: "g-nav g-next", "aria-label": "Next screenshot",
      onclick: function () { go(idx + 1, true); } }, icon("next"));
    // every caption sits in the same spot and only the current one shows, so the space under the
    // screenshots is always as tall as the longest caption: the box keeps one size as you swipe
    var capLines = shots.map(function (s) { return h("span", null, s.caption || ""); });
    var caption = h("p", { class: "g-caption" }, capLines);
    var count = h("span", { class: "g-count" });
    var thumbs = opts.thumbs ? shots.map(function (s, n) {
      return h("button", { type: "button", class: "g-thumb",
        "aria-label": "Show screenshot " + (n + 1) + (s.caption ? ": " + s.caption : ""),
        onclick: function () { go(n, true); } }, h("img", { src: s.src, alt: "", loading: "lazy", draggable: "false" }));
    }) : [];
    var strip = thumbs.length ? h("div", { class: "g-thumbs" }, thumbs) : null;
    var many = shots.length > 1;
    var root = h("div", { class: "gallery" + (opts.kind ? " g-" + opts.kind : ""), style: opts.style, role: "group",
      "aria-label": (opts.kind === "mobile" ? "Phone screenshots of " : "Screenshots of ") + title },
      h("div", { class: "g-stage" }, track, many ? [prev, next] : null),
      h("div", { class: "g-info" }, caption, many ? count : null),
      strip);

    function show(n) {
      idx = n;
      capLines.forEach(function (c, k) { c.classList.toggle("is-on", k === n); });
      count.textContent = pad(n + 1) + " / " + pad(shots.length);
      prev.disabled = n === 0;
      next.disabled = n === shots.length - 1;
      // only the current screenshot and thumbnail are tab stops; arrow keys move between them
      slides.forEach(function (s, k) { if (opts.zoom) s.tabIndex = k === n ? 0 : -1; });
      thumbs.forEach(function (t, k) {
        t.tabIndex = k === n ? 0 : -1;
        if (k === n) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
      });
    }
    // keeps the thumbnail strip in step with the screenshots: at is where the screenshots are
    // (2.4 = 40% of the way from the third to the fourth), and the strip glides along with it,
    // so the current thumbnail stays in the middle even in the middle of a swipe
    function followThumbs(at) {
      if (!strip || !strip.clientWidth) return;
      var a = Math.max(0, Math.min(thumbs.length - 1, Math.floor(at))), b = Math.min(thumbs.length - 1, a + 1);
      var k = Math.max(0, Math.min(1, at - a));
      var mid = function (t) { return t.offsetLeft + t.offsetWidth / 2; };
      strip.scrollLeft = Math.max(0, mid(thumbs[a]) + (mid(thumbs[b]) - mid(thumbs[a])) * k - strip.clientWidth / 2);
    }
    function centerThumb() { followThumbs(idx); } // the current thumbnail in the middle
    // Arrows, thumbnails and keys switch instantly with a short slide-in. (Scripted smooth
    // scrolling gets cut short by other scrolling on the page; finger swipes still glide.)
    function go(n, animate) {
      n = Math.max(0, Math.min(shots.length - 1, n));
      var from = idx;
      show(n);
      track.scrollLeft = n * track.clientWidth;
      centerThumb();
      if (animate && n !== from && !noMotion) {
        var img = slides[n].firstChild;
        img.classList.remove("g-in-left", "g-in-right");
        void img.offsetWidth; // restart the animation
        img.classList.add(n > from ? "g-in-right" : "g-in-left");
      }
    }
    // a swipe: the counter, caption and highlighted thumbnail switch halfway between two screenshots,
    // and the thumbnail strip moves along with the finger, frame by frame
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var at = track.scrollLeft / Math.max(1, track.clientWidth);
        var n = Math.round(at);
        if (n !== idx && n >= 0 && n < shots.length) show(n);
        followThumbs(at);
      });
    }, { passive: true });
    root.addEventListener("keydown", function (e) {
      if (!isArrow(e)) return;
      e.preventDefault();
      var onSlide = slides.indexOf(document.activeElement) > -1, onThumb = thumbs.indexOf(document.activeElement) > -1;
      go(idx + (e.key === "ArrowRight" ? 1 : -1), true);
      if (onSlide) slides[idx].focus({ preventScroll: true });
      if (onThumb) thumbs[idx].focus({ preventScroll: true });
    });

    show(0);
    return { el: root, go: go, index: function () { return idx; }, slide: function (n) { return slides[n]; } };
  }

  // full-screen view, opened by tapping a screenshot in the popup
  var lightbox = h("dialog", { class: "lightbox", "aria-label": "Screenshots, full screen" });
  document.body.appendChild(lightbox);
  var canZoom = typeof lightbox.showModal === "function";
  var lbGallery = null, lbDone = null;
  function openLightbox(shots, title, start, done, kind) {
    lightbox.textContent = "";
    lbGallery = gallery(shots, title, { thumbs: false, kind: kind });
    lbDone = done;
    var close = h("button", { type: "button", class: "dialog-close", "aria-label": "Close full screen view",
      onclick: closeLightbox }, icon("close"));
    append(lightbox, [lbGallery.el, close]);
    lightbox.showModal();
    lbGallery.go(start, false);
    close.focus();
  }
  // empty the full-screen view and send the popup back to the screenshot it ended on
  function finishLightbox() {
    if (!lbGallery) return;
    var at = lbGallery.index(), done = lbDone;
    lightbox.textContent = "";
    lbGallery = lbDone = null;
    if (done) done(at);
  }
  function closeLightbox() {
    if (lightbox.open) lightbox.close();
    finishLightbox();
  }
  // Escape closes it natively; that close event arrives a moment later, so skip it
  // if the view was opened again in the meantime
  lightbox.addEventListener("close", function () { if (!lightbox.open) finishLightbox(); });
  lightbox.addEventListener("cancel", function (e) { e.preventDefault(); closeLightbox(); }); // Escape, right away
  lightbox.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || !lbGallery || !isArrow(e)) return;
    e.preventDefault();
    lbGallery.go(lbGallery.index() + (e.key === "ArrowRight" ? 1 : -1), true);
  });

  /* ---------- project dialog ---------- */
  var dialog = $("#project-dialog");
  var dialogBody = $("#dialog-body");
  var lastFocus = null;
  var dialogGallery = null;

  function section(title, content) {
    if (!content) return null;
    return h("section", { class: "d-section" }, h("h4", null, title), content);
  }

  function openProject(i) {
    var p = projects[i];
    if (!p) return;
    lastFocus = document.activeElement;
    dialogBody.textContent = "";
    var metaBits = [p.client, p.year].filter(has);
    var links = [];
    if (has(p.live)) links.push(h("a", { class: "btn", href: p.live, target: "_blank", rel: "noopener" }, "View live project ", icon("arrow")));
    if (has(p.code)) links.push(h("a", { class: "btn btn-ghost", href: p.code, target: "_blank", rel: "noopener" }, "View code ", icon("arrow")));

    // screenshots get a swipeable gallery at the top; otherwise the project's cover picture.
    // With both web and phone screenshots, a Web / Mobile switch picks which set is shown.
    var sets = shotSets(p);
    var galleryBox = null, setSwitch = null, setButtons = [], currentSet = -1, boxTimer = null;
    dialogGallery = null;
    function useSet(k) {
      var set = sets[k], from = currentSet;
      currentSet = k;
      // remember the current height, so the box can grow or shrink smoothly to the new set's
      var startH = from > -1 ? galleryBox.offsetHeight : 0;
      clearTimeout(boxTimer);
      galleryBox.style.height = galleryBox.style.overflow = galleryBox.style.transition = "";
      if (dialogGallery) dialogGallery.el.remove();
      dialogGallery = gallery(set.shots, p.title, {
        thumbs: set.shots.length > 1,
        style: pastel(i),
        kind: set.kind,
        zoom: canZoom ? function (n) {
          openLightbox(set.shots, p.title, n, function (at) {
            // back in the popup, stay on the screenshot they ended on
            dialogGallery.go(at, false);
            dialogGallery.slide(at).focus({ preventScroll: true });
          }, set.kind);
        } : null,
      });
      galleryBox.appendChild(dialogGallery.el);
      setButtons.forEach(function (b, n) { b.setAttribute("aria-pressed", String(n === k)); });
      if (setSwitch) setSwitch.style.setProperty("--k", k); // slides the dark pill under the tapped button
      if (from < 0 || noMotion) return;
      // the new screenshots slide in from the side of the button that was tapped
      dialogGallery.el.classList.add(k > from ? "g-enter-right" : "g-enter-left");
      var endH = galleryBox.offsetHeight;
      if (startH && endH !== startH) {
        galleryBox.style.height = startH + "px";
        galleryBox.style.overflow = "hidden";
        void galleryBox.offsetHeight; // start from the old height
        galleryBox.style.transition = "height .45s var(--ease)";
        galleryBox.style.height = endH + "px";
        boxTimer = setTimeout(function () { galleryBox.style.height = galleryBox.style.overflow = galleryBox.style.transition = ""; }, 480);
      }
    }
    if (sets.length) {
      setButtons = sets.length > 1 ? sets.map(function (set, k) {
        return h("button", { type: "button", onclick: function () { if (k !== currentSet) useSet(k); } },
          set.label, h("span", { class: "g-set-count" }, String(set.shots.length)));
      }) : [];
      setSwitch = setButtons.length ? h("div", { class: "g-sets", role: "group", "aria-label": "Which screenshots to show",
        style: "--n:" + sets.length + ";--k:0" }, h("span", { class: "g-sets-pill", "aria-hidden": "true" }), setButtons) : null;
      galleryBox = h("div", { class: "g-box" }, setSwitch);
      useSet(0);
    }

    append(dialogBody, [
      h("button", { type: "button", class: "dialog-close", "aria-label": "Close", onclick: closeProject }, icon("close")),
      galleryBox || cover(p, i, true),
      h("div", { class: "dialog-content" },
        h("div", { class: "card-meta" }, h("span", null, metaBits.join(" · ")), sampleBadge(p)),
        h("h3", { id: "dialog-title" }, p.title),
        has(p.summary) ? h("p", { class: "dialog-lead" }, p.summary) : null,
        section("The challenge", has(p.challenge) ? h("p", null, p.challenge) : null),
        section("What I built", has(p.solution) ? h("p", null, p.solution) : null),
        section("Results", (p.results && p.results.length) ? h("ul", { class: "results" }, p.results.map(function (r) { return h("li", null, r); })) : null),
        section("Highlights", (p.highlights && p.highlights.length) ? h("ul", { class: "results" }, p.highlights.map(function (r) { return h("li", null, r); })) : null),
        section("Built with", (p.tags && p.tags.length) ? h("ul", { class: "chips" }, p.tags.map(function (t) { return h("li", null, t); })) : null),
        links.length ? h("div", { class: "dialog-actions" }, links) : null
      ),
    ]);

    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.documentElement.classList.add("no-scroll");
    dialog.scrollTop = 0;
    var closeBtn = $(".dialog-close", dialog);
    if (closeBtn) closeBtn.focus();
  }

  function closeProject() {
    if (dialog.open) {
      if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
    }
    document.documentElement.classList.remove("no-scroll"); // page scrolls again right away
  }
  dialog.addEventListener("close", function () {
    if (dialog.open) return; // opened again before this late event arrived
    document.documentElement.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  });
  // (clicking outside the popup does nothing on purpose: it closes only with the ✕ button, or Escape)
  // left / right arrow keys flip through the screenshots
  dialog.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || !dialogGallery || !isArrow(e)) return;
    e.preventDefault();
    dialogGallery.go(dialogGallery.index() + (e.key === "ArrowRight" ? 1 : -1), true);
  });

  /* ---------- phones: drag a popup down to close it (the ✕ buttons are hidden there) ---------- */
  var phoneScreen = window.matchMedia ? window.matchMedia("(max-width: 760px)") : null;
  function swipeToClose(panel, close) {
    var state = "", sx = 0, sy = 0, dy = 0, lastY = 0, lastT = 0, speed = 0;
    panel.addEventListener("touchstart", function (e) {
      // starts only when the popup is scrolled to its top, like an app's bottom sheet
      state = (phoneScreen && phoneScreen.matches && e.touches.length === 1 && panel.scrollTop <= 0) ? "wait" : "";
      sx = e.touches[0].clientX; sy = lastY = e.touches[0].clientY; lastT = e.timeStamp; dy = 0; speed = 0;
    }, { passive: true });
    panel.addEventListener("touchmove", function (e) {
      if (!state) return;
      var x = e.touches[0].clientX, y = e.touches[0].clientY;
      if (state === "wait") {
        var across = Math.abs(x - sx), down = y - sy;
        if (across < 4 && Math.abs(down) < 4) return;
        // only a mostly-downward drag closes; sideways swipes flip screenshots, upward ones scroll
        if (down <= 0 || across > down) { state = ""; return; }
        state = "drag";
        panel.style.transition = "none";
      }
      e.preventDefault(); // the popup follows the finger instead of scrolling
      dy = Math.max(0, y - sy);
      speed = (y - lastY) / Math.max(1, e.timeStamp - lastT);
      lastY = y; lastT = e.timeStamp;
      panel.style.transform = "translateY(" + dy + "px)";
    }, { passive: false });
    function release() {
      if (state !== "drag") { state = ""; return; }
      state = "";
      // far enough, or a quick flick: slide away and close; otherwise spring back
      var away = dy > Math.min(120, panel.offsetHeight * 0.25) || (speed > 0.5 && dy > 40);
      panel.style.transition = "transform .28s cubic-bezier(.2, .8, .2, 1)";
      panel.style.transform = away ? "translateY(" + (panel.offsetHeight + 40) + "px)" : "";
      setTimeout(function () {
        if (away) close();
        panel.style.transition = "";
        panel.style.transform = "";
      }, 280);
    }
    panel.addEventListener("touchend", release);
    panel.addEventListener("touchcancel", release);
  }
  swipeToClose(dialog, closeProject);
  swipeToClose(lightbox, closeLightbox);

  /* ---------- services ----------
     A grid of cards in two widths. Each card opens with a small drawing of that kind of work, in
     the card's own pastel color (just shapes, no real data), then the title, the text and what's
     included. The drawings come alive when the cards scroll into view (style.css, "section entrances"),
     and the web app, flow, dashboard and task list keep moving after that. */
  var servicesEl = $("#services-list");
  var services = S.services || [];

  function shapes(n, tag) { var a = []; for (var i = 0; i < n; i++) a.push(h(tag || "i")); return a; }
  // a little mouse pointer (with a ring for its clicks) that uses the web app drawing
  function pointer() {
    var p = h("span", { class: "sv-pointer" }, h("i"));
    p.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 16 16"><path d="M1.5 1.5v12.2l3.3-3.1 2.4 4.8 2.2-1-2.3-4.7 4.6-.2z"/></svg>');
    return p;
  }
  // one drawing for each icon name content.js offers; any other name gets its icon on the pastel
  function serviceArt(kind) {
    var art = null;
    if (kind === "web") { // a small web app: sidebar, a few numbers and a table
      art = h("div", { class: "sv-win" },
        h("div", { class: "sv-bar" }, shapes(3), h("span", { class: "sv-url" })),
        h("div", { class: "sv-app" },
          h("div", { class: "sv-side" }, shapes(4)),
          h("div", { class: "sv-main" },
            h("div", { class: "sv-head" }, h("b"), h("span", { class: "sv-btn" })),
            h("div", { class: "sv-tiles" }, shapes(3)),
            h("div", { class: "sv-rows" }, [0, 1, 2].map(function () {
              return h("div", { class: "sv-tr" }, h("i"), h("b"), h("em"));
            })))),
        pointer());
    } else if (kind === "automation") { // a sheet sets off a script, which sends an email
      art = h("div", { class: "sv-auto" },
        h("div", { class: "sv-flow" },
          h("span", { class: "sv-node" }, icon("sheet")),
          h("span", { class: "sv-link" }, h("i")),
          h("span", { class: "sv-node sv-node-main" }, icon("automation")),
          h("span", { class: "sv-link" }, h("i")),
          h("span", { class: "sv-node" }, icon("mail"))),
        h("div", { class: "sv-toast" }, h("span", { class: "sv-toast-ok" }, icon("check")), h("b"), h("i")));
    } else if (kind === "data") { // a dashboard: three figures over a bar chart
      art = h("div", { class: "sv-win sv-dash" },
        h("div", { class: "sv-kpis" }, [0, 1, 2].map(function () { return h("div", { class: "sv-kpi" }, h("b"), h("strong")); })),
        h("div", { class: "sv-chart" }, shapes(9), h("span", { class: "sv-scan" })));
    } else if (kind === "support") { // a to-do list ticking itself off, the last one still in progress
      art = h("div", { class: "sv-win sv-list" }, [0, 1, 2].map(function () {
        return h("div", { class: "sv-task" }, h("span", { class: "sv-tick" }, icon("check")), h("b"), h("em"));
      }));
    } else if (kind === "mobile") { // a phone with a few cards on it
      art = h("div", { class: "sv-phone" }, h("span", { class: "sv-notch" }), [0, 1, 2].map(function () {
        return h("div", { class: "sv-card" }, h("i"), h("b"));
      }));
    } else if (kind === "design") { // a type sample and a palette
      art = h("div", { class: "sv-design" }, h("span", { class: "sv-aa" }, "Aa"), h("div", { class: "sv-swatches" }, shapes(4)));
    }
    return h("div", { class: "sv-art sv-art-" + (art ? kind : "icon"), "aria-hidden": "true" },
      art || h("span", { class: "sv-icon" }, icon(kind)));
  }

  if (services.length) {
    services.forEach(function (s) {
      var points = (Array.isArray(s.points) ? s.points : []).filter(has);
      var item = h("li", { class: "service reveal" },
        h("div", { class: "service-inner" },
          serviceArt(s.icon),
          h("div", { class: "service-body" },
            h("h3", null, s.title),
            has(s.text) ? h("p", null, s.text) : null,
            points.length ? h("ul", { class: "service-points", "aria-label": "Includes" },
              points.map(function (p) { return h("li", null, p); })) : null)));
      edgeGlow(item); // the card's edge and a soft glow inside it follow the mouse
      servicesEl.appendChild(item);
    });

    // the bar under the cards: your photo (with a green "available" dot), the question in big type
    // with the rest of the line under it, and the button with an arrow
    var cta = $("#services-cta"), ctaText = $("#services-cta p"), ctaBtn = $("#services-cta a");
    if (!ctaText || !ctaBtn) cta.remove();
    else {
      var line = ctaText.textContent, q = line.indexOf("? ");
      ctaText.textContent = "";
      (q > 0 ? [h("strong", null, line.slice(0, q + 1)), h("span", null, line.slice(q + 2))] : [h("strong", null, line)])
        .forEach(function (el) { ctaText.appendChild(el); });
      if (has(S.photo)) {
        cta.insertBefore(h("span", { class: "cta-face", "aria-hidden": "true" },
          h("img", { src: S.photo, alt: "", loading: "lazy" }), h("i")), ctaText);
      }
      ctaBtn.appendChild(icon("arrow"));
    }
  } else {
    $("#services").remove();
    $all('a[href="#services"]').forEach(function (a) { a.remove(); });
  }

  /* ---------- about: your photo in its frame ---------- */
  var portrait = $("#portrait");
  portrait.appendChild(h("div", { class: "portrait-frame" }, has(S.photo)
    ? h("img", { src: S.photo, alt: "Photo of " + (S.name || "me"), loading: "lazy" })
    : h("span", { class: "portrait-initials", "aria-hidden": "true" }, initials(S.name || "Your Name"))));
  var aboutText = $("#about-text");
  (S.about || []).forEach(function (para) { if (has(para)) aboutText.appendChild(h("p", null, para)); });
  // each group of tools gets its name beside (or, on phones, above) its chips
  var skillsEl = $("#skills");
  skillGroups.forEach(function (g) {
    var chips = h("ul", { class: "chips" }, g.items.map(function (s) { return h("li", null, s); }));
    skillsEl.appendChild(has(g.name) ? h("div", { class: "skill-group" }, h("h4", null, g.name), chips) : chips);
  });
  if (!allSkills.length) skillsEl.parentNode.remove();

  /* ---------- contact ---------- */
  var ctPanel = $("#ct-panel");
  // a hand-drawn line under the headline's italic word; it draws itself in once the words have risen
  var lovely = $("#contact-title em");
  if (lovely) {
    lovely.classList.add("ct-em");
    lovely.insertAdjacentHTML("beforeend",
      '<svg class="ct-underline" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">' +
      '<path pathLength="1" d="M4 11.5C42 4.5 84 3 120 6.2c27 2.3 50 3.8 76-1.6"/></svg>');
  }
  // Other ways in, on one card beside the form: your email with a Copy button, then the logos of the
  // places clients can find you (social in content.js). Viber and WeChat have no web page to open, so
  // their logos open a small card with your number or ID, a Copy button and your QR code.
  var ctCard = $("#ct-card");
  var emailLink = $("#email-link");
  var emailBtn = $("#email-btn");
  // a Copy button: copies the text, and turns lime with a check mark and "Copied" for 2 seconds
  function copyButton(btn, text) {
    var word = h("span", { class: "ct-copy-word", "aria-live": "polite" }, "Copy"), timer;
    append(btn, [icon("copy"), icon("check"), word]);
    btn.addEventListener("click", function () {
      var done = function () {
        btn.classList.add("is-copied"); word.textContent = "Copied";
        clearTimeout(timer);
        timer = setTimeout(function () { btn.classList.remove("is-copied"); word.textContent = "Copy"; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy this:", text); });
      } else {
        window.prompt("Copy this:", text);
      }
    });
    return btn;
  }
  var mailto = has(S.email) ? "mailto:" + S.email + "?subject=" + encodeURIComponent("Project inquiry") : "";
  if (mailto) {
    emailLink.href = mailto;
    // if the address ever has to wrap on a narrow screen, it breaks right after the @
    var at = S.email.indexOf("@");
    append(emailLink, [
      h("span", { class: "ct-mail-icon" }, icon("mail")),
      h("span", { class: "ct-mail-text" },
        h("span", { class: "ct-small" }, "Prefer email?"),
        at > 0
          ? h("span", { class: "ct-mail-addr" }, S.email.slice(0, at + 1), document.createElement("wbr"), S.email.slice(at + 1))
          : h("span", { class: "ct-mail-addr" }, S.email)),
    ]);
    emailBtn.href = mailto;
    copyButton($("#copy-email"), S.email);
  } else {
    $(".ct-mail-row").remove();
    emailBtn.remove();
  }

  var social = S.social || {};
  var webLink = function (u) { u = String(u).trim(); return /^[a-z][a-z0-9+.-]*:/i.test(u) ? u : "https://" + u.replace(/^\/+/, ""); };
  var socialList = $("#contact-links");
  var chatPop = null; // the small card Viber and WeChat open (made the first time one is pressed)
  var popFor = null;  // the logo whose card is open
  function closePop(refocus) {
    if (!popFor) return;
    popFor.setAttribute("aria-expanded", "false");
    popFor.classList.remove("is-open");
    if (refocus) popFor.focus();
    chatPop.classList.remove("is-open");
    popFor = null;
  }
  function openPop(btn, key) {
    var B = BRANDS[key], viber = key === "viber";
    var value = String(social[key]).trim(), qr = social[key + "Qr"];
    if (!chatPop) {
      chatPop = h("div", { class: "ct-pop", id: "ct-pop", role: "dialog", tabindex: "-1" });
      ctCard.appendChild(chatPop);
      document.addEventListener("pointerdown", function (e) {
        if (popFor && !chatPop.contains(e.target) && !popFor.contains(e.target)) closePop(false);
      });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popFor) closePop(true); });
    }
    chatPop.textContent = "";
    chatPop.setAttribute("aria-label", B.label);
    chatPop.style.setProperty("--brand", B.color);
    append(chatPop, [
      h("div", { class: "ct-pop-head" },
        h("span", { class: "ct-pop-logo" }, brand(key)),
        h("span", { class: "ct-pop-title" }, h("strong", null, B.label), h("span", null, viber ? "Message me on Viber" : "Add me on WeChat")),
        h("button", { class: "ct-pop-close", type: "button", "aria-label": "Close", onclick: function () { closePop(true); } }, icon("close"))),
      has(qr) ? h("img", { class: "ct-pop-qr", src: qr, alt: B.label + " QR code", loading: "lazy" }) : null,
      h("div", { class: "ct-pop-value" },
        h("span", { class: "ct-pop-id" }, h("span", { class: "ct-small" }, viber ? "Number" : "WeChat ID"), h("span", null, value)),
        copyButton(h("button", { class: "ct-copy", type: "button", "aria-label": "Copy " + (viber ? "Viber number" : "WeChat ID") }), value)),
      viber
        ? h("a", { class: "ct-pop-open", href: "viber://chat?number=%2B" + value.replace(/\D/g, "") }, brand("viber"), "Open Viber")
        : h("p", { class: "ct-pop-hint" }, has(qr) ? "Scan the code in WeChat, or search the ID under Add Contacts." : "In WeChat, search this ID under Add Contacts."),
    ]);
    // the little point under the card sits right below the logo that opened it
    chatPop.classList.add("is-open");
    var br = btn.getBoundingClientRect(), pr = chatPop.getBoundingClientRect();
    chatPop.style.setProperty("--nub", Math.round(Math.min(Math.max(br.left + br.width / 2 - pr.left, 22), pr.width - 22)) + "px");
    btn.setAttribute("aria-expanded", "true");
    btn.classList.add("is-open");
    popFor = btn;
    chatPop.focus({ preventScroll: true });
  }
  Object.keys(BRANDS).forEach(function (key) {
    if (!has(social[key])) return;
    var B = BRANDS[key], chat = key === "viber" || key === "wechat";
    var props = { class: "ct-soc ct-soc-" + key, style: "--brand:" + B.color + ";--i:" + socialList.children.length, "data-label": B.label, "aria-label": B.label };
    var el;
    if (chat) {
      props.type = "button";
      props["aria-haspopup"] = "dialog";
      props["aria-expanded"] = "false";
      props["aria-controls"] = "ct-pop";
      el = h("button", props, brand(key));
      el.addEventListener("click", function () {
        var same = popFor === el;
        closePop(false);
        if (!same) openPop(el, key);
      });
    } else {
      // WhatsApp: a chat with your number (digits only, with the country code)
      props.href = key === "whatsapp" ? "https://wa.me/" + String(social[key]).replace(/\D/g, "") : webLink(social[key]);
      props.target = "_blank";
      props.rel = "noopener";
      props["aria-label"] = B.label + " (opens in a new tab)";
      el = h("a", props, brand(key));
    }
    socialList.appendChild(h("li", null, el));
  });
  if (!socialList.children.length) $("#ct-social").remove();
  if (!mailto && !socialList.children.length) $(".ct-reach").remove();
  else edgeGlow(ctCard);

  // "What happens next", along the bottom of the panel: a card for each step, joined by arrows. With
  // the form on, the cards follow it: the card for the part the visitor is filling in ("You're here")
  // has a light running round its edge and a bar that fills up as they type, each card gets a check
  // mark once its part is done, and when they press Send the card after the form lights up.
  var stepsEl = $("#cf-steps");
  var steps = Array.isArray(S.contactSteps) ? S.contactSteps.filter(function (s) { return s && has(s.title); }) : [];
  var stepItems = steps.map(function (s, i) {
    var li = h("li", { class: "ct-step", style: "--i:" + i },
      h("div", { class: "ct-step-top" },
        h("span", { class: "ct-step-icon", "aria-hidden": "true" }, icon(s.icon || "mail"), icon("check")),
        h("span", { class: "ct-step-status" })),
      h("div", { class: "ct-step-text" }, h("strong", null, s.title), has(s.text) ? h("p", null, s.text) : null),
      h("span", { class: "ct-step-bar", "aria-hidden": "true" }, h("span")),
      i ? h("span", { class: "ct-step-link", "aria-hidden": "true" }, icon("next")) : null); // the arrow into this card
    edgeGlow(li);
    stepsEl.appendChild(li);
    return li;
  });
  if (!stepItems.length) $("#ct-next").remove();
  var stepTimer = 0, stepNow = -1;
  // paints the cards. done: true or false for each card. at: the card the visitor is on. how: "form"
  // (they're filling in its part, and fill says how far along they are, 0 to 1), "ready" (the whole
  // form is filled in, so the card after it waits for Send) or "sent" (their message has gone)
  var markSteps = function (done, at, how, fill) {
    clearTimeout(stepTimer);
    var last = stepItems.length - 1, lit = how !== "ready";
    var after = -1; // the next card still to come: "Up next"
    for (var j = at + 1; lit && after < 0 && j <= last; j++) if (!done[j]) after = j;
    stepItems.forEach(function (li, i) {
      var here = i === at;
      li.classList.toggle("is-done", !!done[i]);
      li.classList.toggle("is-next", i === after || (here && !lit));
      li.classList.toggle("is-ready", here && !lit);
      li.classList.toggle("is-waiting", here && how === "sent"); // under way: the bar sweeps along
      if (!(here && lit)) { li.classList.remove("is-now"); li.removeAttribute("aria-current"); }
      $(".ct-step-status", li).textContent = done[i] ? "Done"
        : here ? (how === "sent" ? "Reply on its way" : how === "ready" ? "Press Send" : "You're here")
        : i === after ? "Up next" : i === last ? "Final step" : "Later";
    });
    var li = lit && stepItems[at];
    var moving = li && stepNow >= 0 && at > stepNow && !noMotion;
    stepNow = li ? at : -1;
    if (!li) return;
    li.style.setProperty("--fill", (fill || 0).toFixed(3));
    li.setAttribute("aria-current", "step");
    // moving on to a later card: the finished one settles first, then the next one lights up
    if (moving && !li.classList.contains("is-now")) stepTimer = setTimeout(function () { li.classList.add("is-now"); }, 650);
    else li.classList.add("is-now");
  };

  /* ---------- contact form: each message is emailed to you by your Google Apps Script ----------
     Labels float up as you type, each field gets a check mark once it's filled in properly, a bar
     fills up as the form is completed and the button lights up when everything is ready. Sending
     flies the paper plane off, draws a check mark and sends a wave across the page background. */
  var card = $("#cf-card"), form = $("#contact-form");
  if (card && form && has(S.contactFormUrl)) {
    card.hidden = false;
    ctPanel.classList.add("has-form");
    $(".cf-send-icon", form).appendChild(icon("send"));
    $all(".cf-ok", form).forEach(function (s) { s.appendChild(icon("check")); });
    var note = $(".cf-note", form);
    note.insertBefore(icon("lock"), note.firstChild);

    var cfStatus = $("#cf-status"), sendBtn = $(".cf-send", form), sendLabel = $(".cf-send-label", form);
    var bar = $("#cf-bar"), meter = $("#cf-meter");
    var say = function (text, isError) { cfStatus.textContent = text; cfStatus.classList.toggle("is-error", !!isError); };
    var fallback = has(S.email) ? " You can also email me at " + S.email + "." : "";
    // the fields, and how many characters each needs (not counting spaces at the ends)
    var fields = $all(".cf-field", form).map(function (wrap) {
      var el = $("input, textarea", wrap);
      return { wrap: wrap, el: el, min: el.tagName === "TEXTAREA" ? 10 : el.name === "name" ? 2 : 1, ok: false };
    });

    // the fields each "What happens next" card follows (its "fields" in content.js). If no card says,
    // the first card follows the whole form. The card after the last of them lights up on Send.
    var byName = {};
    fields.forEach(function (f) { byName[f.el.name] = f; });
    var stepParts = steps.map(function (s) {
      return (Array.isArray(s.fields) ? s.fields : []).map(function (n) { return byName[n]; }).filter(Boolean);
    });
    if (stepParts.length && !stepParts.some(function (p) { return p.length; })) stepParts[0] = fields.slice();
    var formEnd = stepParts.reduce(function (end, p, i) { return p.length ? i : end; }, -1);
    var isSent = false;
    var followForm = function () {
      if (!stepItems.length) return;
      var at = -1, before = true;
      var done = stepParts.map(function (p, i) {
        if (i > formEnd) return false;
        var d = p.length ? p.every(function (f) { return f.ok; }) : before; // a card with no fields: done once those before it are
        if (!d && at < 0) at = i;
        before = before && d;
        return d;
      });
      if (isSent || at < 0) return markSteps(done, formEnd + 1, isSent ? "sent" : "ready");
      // how far along the visitor's card is: a finished field counts in full, one being typed in partly
      var part = stepParts[at];
      markSteps(done, at, "form", part.reduce(function (sum, f) {
        return sum + (f.ok ? 1 : Math.min(f.el.value.trim().length / f.min, 1) * .6);
      }, 0) / part.length);
    };

    // a ripple in the page background, starting from an element (the background script draws it)
    var wave = function (el, amp, life) {
      var r = el.getBoundingClientRect();
      document.dispatchEvent(new CustomEvent("page:ripple", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2, amp: amp, life: life } }));
    };
    var shake = function (el) {
      el.classList.remove("cf-shake");
      void el.offsetWidth; // restarts the animation
      el.classList.add("cf-shake");
      setTimeout(function () { el.classList.remove("cf-shake"); }, 600);
    };
    // checks every field, ticks the finished ones and fills the progress bar
    var refresh = function (typing) {
      var done = 0;
      fields.forEach(function (f) {
        f.el.setCustomValidity(f.el.value.trim().length >= f.min ? "" : "Please fill this in");
        var ok = f.el.checkValidity();
        if (ok && !f.ok && typing) wave($(".cf-ok", f.wrap), 12, 1700); // a small wave each time a field is done
        f.ok = ok;
        f.wrap.classList.toggle("is-ok", ok);
        if (ok) done++;
      });
      var all = done === fields.length;
      bar.style.transform = "scaleX(" + done / fields.length + ")";
      followForm(); // the "What happens next" cards follow along
      meter.textContent = all ? "Ready to send" : done + " of " + fields.length + " completed";
      form.classList.toggle("is-ready", all);
      if (all && typing && cfStatus.classList.contains("is-error")) say(""); // the visitor has fixed what was missing
    };
    form.addEventListener("input", function () { refresh(true); });
    form.addEventListener("change", function () { refresh(true); }); // e.g. the browser filling in name and email
    refresh(false);

    var resetButton = function () {
      sendBtn.disabled = false;
      form.classList.remove("is-sending");
      sendLabel.textContent = "Send message";
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sendBtn.disabled) return;
      refresh(false);
      form.classList.add("cf-tried"); // from now on, unfinished fields are outlined
      var bad = fields.filter(function (f) { return !f.ok; });
      if (bad.length) {
        bad.forEach(function (f) { shake(f.wrap); });
        bad[0].el.focus();
        say("Please add your name, a valid email address and a short description of your project.", true);
        return;
      }
      var data = new URLSearchParams();
      new FormData(form).forEach(function (v, k) { data.append(k, String(v).trim()); });
      var who = { name: data.get("name"), email: data.get("email") };

      sendBtn.disabled = true;
      form.classList.add("is-sending");
      sendLabel.textContent = "Sending…";
      say("");
      var sent = false;
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
      fetch(S.contactFormUrl, { method: "POST", body: data, signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok) throw new Error((res && res.error) || "failed");
          sent = true;
          sendLabel.textContent = "Sent";
          form.classList.add("is-flying"); // the paper plane flies off, then the thank-you appears
          setTimeout(function () { showSent(who); }, noMotion ? 0 : 520);
        })
        .catch(function (err) {
          var why = err && err.message;
          if (why === "busy") say("Lots of messages are coming in right now. Please try again in a little while." + fallback, true);
          else if (why === "missing") say("Please check your name, email address and message, then try again.", true);
          else say("Sorry, your message couldn't be sent. Please try again." + fallback, true);
          shake(sendBtn);
        })
        .then(function () {
          clearTimeout(timer);
          if (!sent) resetButton();
        });
    });

    var showSent = function (who) {
      var first = String(who.name || "").split(" ")[0];
      var mark = h("div", { class: "cf-done-mark", "aria-hidden": "true" });
      var sparks = "";
      for (var i = 0; i < 10; i++) sparks += '<i style="--a:' + i * 36 + 'deg"></i>';
      mark.innerHTML = '<svg viewBox="0 0 80 80"><circle class="cf-ring" cx="40" cy="40" r="36"/>' +
        '<path class="cf-tick" d="M26 41.5l9.5 9.5L55 31"/></svg>' + sparks;
      var panel = h("div", { class: "cf-done", tabindex: "-1" },
        mark,
        h("h3", null, "Message sent"),
        h("p", null, "Thank you" + (first ? ", " + first : "") + ". I'll reply to ", h("strong", null, who.email), " as soon as I can."),
        h("button", {
          type: "button", class: "btn btn-ghost",
          onclick: function () {
            panel.remove();
            form.reset();
            form.classList.remove("cf-tried", "is-flying");
            resetButton();
            say("");
            form.hidden = false;
            isSent = false;
            refresh(false);
            $("#cf-name").focus();
          },
        }, "Send another message"));
      panel.style.minHeight = form.offsetHeight + "px"; // the card keeps its size
      form.hidden = true;
      form.parentNode.insertBefore(panel, form.nextSibling);
      panel.focus({ preventScroll: true });
      isSent = true;
      followForm(); // the card after the form lights up: the reply is on its way
      // a wave across the whole page background, then a second, softer one
      wave(mark, 34, 3200);
      setTimeout(function () { wave(mark, 18, 2600); }, 380);
    };
  }

  /* ---------- footer: your links, and your name in huge letters spanning the full width ---------- */
  var footLinks = $("#footer-links");
  ["github", "linkedin", "facebook"].forEach(function (key) {
    if (has(social[key])) footLinks.appendChild(h("li", null, h("a", { href: webLink(social[key]), target: "_blank", rel: "noopener" }, BRANDS[key].label, icon("arrow"))));
  });
  if (mailto) footLinks.appendChild(h("li", null, h("a", { href: mailto }, "Email", icon("arrow"))));
  if (!footLinks.children.length) footLinks.remove();
  var footWord = $("#footer-word");
  footWord.textContent = S.name || "";
  footWord.classList.add("reveal");
  function fitFooterWord() {
    // measured at 100px, then scaled so the name spans the width of the page's column
    footWord.style.fontSize = "100px";
    var w = footWord.offsetWidth, room = footWord.parentNode.clientWidth;
    if (w && room) footWord.style.fontSize = (100 * room / w).toFixed(2) + "px";
  }
  fitFooterWord();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFooterWord);
  window.addEventListener("resize", fitFooterWord);

  /* ---------- top bar + phone tab bar highlight, and the scroll line along the top ---------- */
  var nav = $(".nav");
  var navLinks = $all(".nav-links a:not(.btn)");
  var progressBar = $("#progress-bar");
  var tabbar = $(".tabbar");
  var tabs = $all(".tabbar a");
  var tabSections = tabs.map(function (a) {
    var id = a.getAttribute("data-section");
    return { link: a, el: id === "top" ? $(".hero") : document.getElementById(id) };
  }).filter(function (t) { return t.el; });

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lockedTab = null, unlockTimer = null;

  function setActive(active) {
    tabSections.forEach(function (t) {
      if (t === active) t.link.setAttribute("aria-current", "true");
      else t.link.removeAttribute("aria-current");
    });
    // the top bar marks the section you're in
    var id = active ? active.link.getAttribute("data-section") : "";
    navLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    // the phone tab bar stays out of the way on Home, and slides in once you're in another section
    if (tabbar) tabbar.classList.toggle("is-hidden", id === "top");
  }
  // the active tab is the last section whose top has passed the upper third of the screen
  function sectionInView() {
    var line = window.innerHeight * 0.35 + window.scrollY, active = tabSections[0];
    tabSections.forEach(function (t) { if (docTop(t.el) <= line) active = t; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = tabSections[tabSections.length - 1];
    return active;
  }
  function unlockSoon(ms) {
    clearTimeout(unlockTimer);
    unlockTimer = setTimeout(function () { lockedTab = null; onScroll(); }, ms);
  }
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 10);
    if (progressBar) {
      var room = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = "scaleX(" + (room > 0 ? Math.min(1, window.scrollY / room) : 0).toFixed(4) + ")";
    }
    // after a tab tap, keep that tab lit until the page has finished gliding there
    if (lockedTab) { unlockSoon(180); return; }
    setActive(sectionInView());
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // tapping a tab lights it up straight away, then glides to its section
  tabSections.forEach(function (t) {
    t.link.addEventListener("click", function (e) {
      e.preventDefault();
      var y = t.link.getAttribute("data-section") === "top" ? 0 : docTop(t.el) - 16;
      lockedTab = t;
      setActive(t);
      unlockSoon(1200); // in case the page is already there and doesn't move
      window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------- phone: projects and services swipe sideways, with dots under them ----------
     (on bigger screens the rows don't scroll and the dots are hidden by style.css) */
  function swipeDots(track, dotsBox, itemSel, label) {
    function update() {
      var items = $all(itemSel, track), dots = $all(".dot-btn", dotsBox);
      if (!items.length || !dots.length) return;
      var center = track.getBoundingClientRect().left + track.clientWidth / 2, best = 0, bestDist = Infinity;
      items.forEach(function (c, i) {
        var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - center);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      // at the very end of the row, the last card is the current one
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = items.length - 1;
      dots.forEach(function (d, i) { d.setAttribute("aria-current", String(i === best)); });
    }
    function build() {
      dotsBox.textContent = "";
      var items = $all(itemSel, track);
      if (items.length < 2) return;
      items.forEach(function (c, i) {
        dotsBox.appendChild(h("button", {
          type: "button", class: "dot-btn", "aria-label": label(c, i),
          onclick: function () {
            var x = track.scrollLeft + c.getBoundingClientRect().left - track.getBoundingClientRect().left - parseFloat(getComputedStyle(track).paddingLeft);
            track.scrollTo({ left: x, behavior: "smooth" });
          },
        }));
      });
      update();
    }
    track.addEventListener("scroll", update, { passive: true });
    build();
    return build;
  }
  var dotsEl = $("#carousel-dots");
  var buildProjectDots = swipeDots(grid, dotsEl, ".card", function (c, i) { return "Show project " + (i + 1); });
  function buildDots() { if (buildProjectDots) buildProjectDots(); } // the projects change when a filter is picked
  if (servicesEl && $("#services-dots")) {
    swipeDots(servicesEl, $("#services-dots"), ".service", function (c) { return "Show " + ($("h3", c) || c).textContent; });
  }

  /* ---------- project spotlight ----------
     A product-launch style tour of a project ("spotlight" in content.js), after the project cards.
     Each block in that list gets a tour of its own, one after another, each in its own section:
       the opening: the project's name, then a big window of the app lying back under it. Scrolling
         stands it up until it fills the screen, its screens change (sign-in, welcome, dashboard)
         and a few facts float in around it.
       highlights: tiles with a title, a line and a screenshot, coming in one after another.
       a chapter word: one huge glowing word over a ruler, its letters closing up as it rises.
       the tour ("Take a closer look"): the main screen in a viewfinder. While it's on screen it plays
         by itself: the camera zooms in on each labelled point in turn and holds there long enough to
         read its label (joined to its point by a line on computers), with buttons to pause or step.
       the modules: a strip of screens to flip through (or swipe), with their names underneath.
     The opening holds still on screen while scrolling plays it (the motion is below, after the film
     scrolling). For people whose device asks for less motion it is all simply laid out, every point
     and label showing at once. */
  var spots = (function buildSpotlights() {
    var first = $("#spotlight");
    if (!first) return [];
    var all = (Array.isArray(S.spotlight) ? S.spotlight : [S.spotlight]).filter(function (D) { return D && typeof D === "object"; });
    if (!all.length) { first.remove(); return []; }
    // the first tour goes in the section index.html has ready, each one after it in a new one right below
    var at = first;
    var secs = all.map(function (D, k) {
      if (!k) return first;
      var sec = h("section", { id: "spotlight-" + (k + 1), class: "spotlight" });
      at.parentNode.insertBefore(sec, at.nextSibling);
      at = sec;
      return sec;
    });
    return all.map(function (D, k) { return buildSpotlight(secs[k], D); }).filter(Boolean);
  })();

  function buildSpotlight(sec, D) {
    var svgNS = "http://www.w3.org/2000/svg";
    var pIndex = -1;
    projects.forEach(function (p, i) { if (pIndex < 0 && p.title === D.project) pIndex = i; });
    var P = pIndex >= 0 ? projects[pIndex] : {};
    var name = has(D.title) ? D.title : (P.title || "");
    sec.setAttribute("aria-label", has(name) ? "Project spotlight: " + name : "Project spotlight");
    var known = shotList(P.gallery).concat(shotList(P.mobileGallery));
    function captionOf(src) {
      for (var i = 0; i < known.length; i++) if (known[i].src === src) return known[i].caption || "";
      return "";
    }
    function list(v) { return Array.isArray(v) ? v : []; }
    function rich(tag, cls, text) { var el = h(tag, { class: cls }); setRich(el, text); return el; }
    function head(label, title) {
      if (!has(title)) return null;
      return h("div", { class: "section-head sl-head stage" }, h("p", { class: "label" }, label), rich("h2", "display-2", title));
    }
    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function smooth(t) { return t * t * (3 - 2 * t); }
    // where an element sits inside a box, ignoring anything moving it on screen right now
    function offsetIn(el, box) {
      var x = 0, y = 0;
      for (; el && el !== box; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
      return [x, y];
    }
    var phoneMq = window.matchMedia ? window.matchMedia("(max-width: 760px)") : null;
    function onPhone() { return !!(phoneMq && phoneMq.matches); }
    var moving = !noMotion;
    var open = null, chapter = null, tour = null;

    /* the opening */
    var screens = list(D.screens).filter(has);
    if (!screens.length && has(P.image)) screens = [P.image];
    if (has(name) && screens.length) {
      var shots = screens.map(function (src, i) {
        return h("img", { class: "sl-screen" + (i ? "" : " is-first"), src: src, decoding: "async",
          alt: i ? "" : (captionOf(src) || "Screenshot of " + name) });
      });
      var facts = list(D.facts).filter(has).slice(0, 3).map(function (f) { return h("li", { class: "sl-fact" }, f); });
      var chips = [P.category].concat(list(P.tags).slice(0, 3)).filter(has);
      var copy = h("div", { class: "sl-open-copy stage" },
        has(D.kicker) ? h("p", { class: "label" }, D.kicker) : null,
        h("h2", { class: "display-2 sl-title" }, name),
        has(D.tagline) ? rich("p", "sl-tagline", D.tagline) : null,
        chips.length ? h("ul", { class: "chips chips-sm sl-chips", "aria-label": "About the project" },
          chips.map(function (c) { return h("li", null, c); })) : null);
      var device = h("div", { class: "sl-device" },
        h("span", { class: "shot-bar", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
        h("div", { class: "sl-screens" }, shots));
      var wrapEl = h("div", { class: "sl-device-wrap" }, device, facts.length ? h("ul", { class: "sl-facts" }, facts) : null);
      var glow = h("div", { class: "sl-glow", "aria-hidden": "true" });
      open = {
        el: h("div", { class: "sl-open" }, h("div", { class: "sl-pin" },
          h("div", { class: "sl-floor", "aria-hidden": "true" }), glow, copy, wrapEl)),
        copy: copy, device: device, wrap: wrapEl, glow: glow, shots: shots, facts: facts, drop: 0, key: "",
        // when each later screen takes over (part of the way through the opening)
        at: shots.map(function (s, i) { return i ? 0.42 + (i - 1) * (0.2 / Math.max(1, shots.length - 2)) : 0; }),
      };
      sec.appendChild(open.el);
    }

    /* the highlights, in tiles */
    var tiles = list(D.highlights).filter(function (t) { return t && (has(t.title) || has(t.image)); });
    if (tiles.length) {
      sec.appendChild(h("div", { class: "container sl-block" }, head("Highlights", D.highlightsTitle),
        h("div", { class: "sl-bento" }, tiles.map(function (t) {
          var el = h("article", { class: "sl-tile reveal" + (t.wide ? " sl-tile-wide" : "") + (t.phone ? " sl-tile-phone" : "") },
            h("div", { class: "sl-tile-text" }, has(t.title) ? h("h3", null, t.title) : null, has(t.text) ? h("p", null, t.text) : null),
            has(t.image) ? h("div", { class: "sl-tile-shot" }, tileShot(t)) : null);
          edgeGlow(el);
          return el;
        }))));
    }
    // a tile's screenshot: its top left corner, or the part around "focus" (in % across and down it);
    // a phone screenshot stands in a phone, rising from the tile's bottom edge
    function tileShot(t) {
      var img = h("img", { src: t.image, alt: captionOf(t.image) || t.title || "", loading: "lazy", decoding: "async" });
      var f = t.focus;
      if (!t.phone && f && isFinite(f.x) && isFinite(f.y)) {
        img.style.setProperty("--fx", +f.x);
        img.style.setProperty("--fy", +f.y);
        img.addEventListener("load", function () {
          if (img.naturalWidth) img.style.setProperty("--r", (img.naturalHeight / img.naturalWidth).toFixed(4));
        });
      }
      return img;
    }

    /* the chapter word */
    if (has(D.chapter)) {
      var letters = String(D.chapter).trim().split("");
      var word = h("h2", { class: "sl-word", "aria-label": String(D.chapter).trim() }, letters.map(function (ch, i) {
        return h("span", { class: "sl-l", "aria-hidden": "true", style: "--d:" + (i - (letters.length - 1) / 2).toFixed(1) }, ch);
      }));
      var ruler = h("div", { class: "sl-ruler", "aria-hidden": "true" }, h("i"));
      chapter = {
        el: h("div", { class: "sl-chapter" }, h("div", { class: "sl-chapter-glow", "aria-hidden": "true" }), word, ruler,
          has(D.chapterText) ? h("p", { class: "sl-chapter-text reveal" }, D.chapterText) : null),
        ruler: ruler.firstChild, key: "",
      };
      sec.appendChild(chapter.el);
    }

    /* the tour: the main screen with its labelled points */
    var T = D.tour || {};
    var pts = list(T.points).filter(function (q) { return q && isFinite(q.x) && isFinite(q.y) && has(q.title); });
    if (has(T.image) && pts.length) {
      var crop = +T.crop > 0 && +T.crop <= 1 ? +T.crop : 1;
      var tImg = h("img", { src: T.image, alt: captionOf(T.image) || "", loading: "lazy", decoding: "async" });
      var dots = pts.map(function (q) {
        return h("span", { class: "sl-dot", style: "left:" + q.x + "%;top:" + (q.y / crop).toFixed(3) + "%" });
      });
      var canvas = h("div", { class: "sl-canvas" }, tImg, dots);
      var view = h("div", { class: "sl-view" }, canvas);
      // points in the top half of the screen get their label in a row above it, the others below;
      // in each row the labels go in the same order as their points, from left to right, each as
      // close above (or below) its point as there's room for, so the lines never cross
      var above = [], below = [];
      pts.forEach(function (q, i) { (q.y / crop < 50 ? above : below).push(i); });
      var cols = Math.max(1, above.length, below.length), colOf = [];
      [above, below].forEach(function (row) {
        row.sort(function (a, b) { return pts[a].x - pts[b].x; });
        var c = row.map(function (i) { return Math.min(cols, Math.max(1, Math.floor(pts[i].x / 100 * cols) + 1)); });
        for (var k = 1; k < c.length; k++) c[k] = Math.max(c[k], c[k - 1] + 1);
        for (k = c.length - 1; k >= 0; k--) c[k] = Math.min(c[k], cols - (c.length - 1 - k), k + 1 < c.length ? c[k + 1] - 1 : cols);
        row.forEach(function (i, n) { colOf[i] = c[n]; });
      });
      var cards = pts.map(function (q, i) {
        var top = above.indexOf(i) >= 0;
        return h("div", { class: "sl-card " + (top ? "sl-card-t" : "sl-card-b"), style: "--col:" + colOf[i] },
          h("h3", null, q.title), has(q.text) ? h("p", null, q.text) : null);
      });
      var zoomEl = h("span", { class: "sl-frame-zoom", "aria-hidden": "true" }, "1.0×"); // how far the camera has zoomed in
      var finder = h("div", { class: "sl-frame" },
        has(T.label) ? h("span", { class: "sl-frame-tag", "aria-hidden": "true" }, T.label) : null, zoomEl, view);
      var svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "sl-lines");
      svg.setAttribute("aria-hidden", "true");
      var paths = pts.map(function () {
        var p = document.createElementNS(svgNS, "path");
        p.setAttribute("pathLength", "1");
        svg.appendChild(p);
        return p;
      });
      var stageEl = h("div", { class: "sl-tour-stage", style: "--cols:" + cols }, finder, cards, svg);
      // under it, the controls: pause, back, a bar for each point (it fills up while that point shows;
      // tap one to go to it) and on
      var playBtn = h("button", { type: "button", class: "sl-ctl sl-play", "aria-label": "Pause the tour", "aria-pressed": "false" },
        icon("pause"), icon("play"));
      var prevBtn = h("button", { type: "button", class: "sl-ctl", "aria-label": "Previous point" }, icon("prev"));
      var nextBtn = h("button", { type: "button", class: "sl-ctl", "aria-label": "Next point" }, icon("next"));
      var segs = pts.map(function (q, i) {
        return h("button", { type: "button", class: "sl-seg", "aria-label": "Point " + (i + 1) + ": " + q.title }, h("i"));
      });
      var ctrl = h("div", { class: "sl-ctrl is-held", role: "group", "aria-label": "Tour controls" },
        playBtn, prevBtn, h("div", { class: "sl-segs" }, segs), nextBtn);
      tour = {
        el: h("div", { class: "sl-tour" }, h("div", { class: "sl-pin" },
          h("div", { class: "container sl-tour-head" }, h("p", { class: "label" }, has(T.kicker) ? T.kicker : "Take a closer look")),
          stageEl, ctrl)),
        stage: stageEl, view: view, canvas: canvas, img: tImg, crop: crop, pts: pts, n: pts.length, zoom: zoomEl,
        dots: dots, cards: cards, paths: paths, svg: svg, ctrl: ctrl, segs: segs, count: -1,
      };
      sec.appendChild(tour.el);
      tImg.addEventListener("load", function () { layout(); });
      if ("ResizeObserver" in window) new ResizeObserver(function () { lines(); }).observe(stageEl);
      if (moving) autoplay(playBtn, prevBtn, nextBtn);
    }

    /* the modules: a strip of screens to flip through */
    var mods = list(D.modules).filter(function (m) { return m && has(m.src); });
    var modsWrap = null;
    if (mods.length) {
      var cur = 0, nM = mods.length, AUTO = 4200, timer = 0, inView = false, hovering = false, focusIn = false, holdUntil = 0, swiped = false;
      var slides = mods.map(function (m, i) {
        return h("button", { type: "button", class: "sl-slide", tabindex: "-1",
          "aria-label": (m.label || captionOf(m.src) || "Screen") + ", view full screen",
          onclick: function () { if (swiped) return; if (i === cur) zoom(); else go(i, true); } },
          h("span", { class: "shot-bar", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
          h("img", { src: m.src, alt: "", loading: "lazy", decoding: "async", draggable: "false" }));
      });
      var pillRow = h("div", { class: "sl-pills", role: "group", "aria-label": "Modules" });
      var pills = mods.map(function (m, i) {
        var b = h("button", { type: "button", class: "sl-pill", "aria-pressed": "false", onclick: function () { go(i, true); } },
          h("span", null, m.label || captionOf(m.src) || "Screen"));
        pillRow.appendChild(b);
        return b;
      });
      var caption = h("p", { class: "sl-caption", "aria-live": "polite" });
      var strip = h("div", { class: "sl-strip" }, h("div", { class: "sl-slides" }, slides),
        nM > 1 ? h("button", { type: "button", class: "sl-nav sl-prev", "aria-label": "Previous module", onclick: function () { go(cur - 1, true); } }, icon("prev")) : null,
        nM > 1 ? h("button", { type: "button", class: "sl-nav sl-next", "aria-label": "Next module", onclick: function () { go(cur + 1, true); } }, icon("next")) : null);
      modsWrap = h("div", { class: "sl-strip-wrap reveal", style: "--auto:" + AUTO + "ms" }, strip, caption, nM > 1 ? pillRow : null);

      // show screen i in the middle, its neighbours peeking in at the sides
      var go = function (i, byHand) {
        cur = ((i % nM) + nM) % nM;
        slides.forEach(function (s, k) {
          var d = k - cur;
          if (d > nM / 2) d -= nM;
          else if (d < -nM / 2) d += nM;
          s.style.setProperty("--d", d);
          s.classList.toggle("is-on", d === 0);
          s.classList.toggle("is-side", d === 1 || d === -1);
          s.tabIndex = d === 0 ? 0 : -1;
        });
        pills.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === cur)); });
        caption.textContent = captionOf(mods[cur].src) || mods[cur].label || "";
        // keep the current name in view when the names scroll sideways (phones)
        var pill = pills[cur];
        if (pillRow.scrollWidth > pillRow.clientWidth + 2) {
          pillRow.scrollTo({ left: pill.offsetLeft - (pillRow.clientWidth - pill.offsetWidth) / 2, behavior: noMotion ? "auto" : "smooth" });
        }
        if (byHand) { holdUntil = Date.now() + 8000; schedule(); }
      };
      // it moves on by itself every few seconds while it's on screen, and waits while someone is
      // pointing at it, has just picked a screen, or is using the keyboard in it
      var schedule = function () {
        clearTimeout(timer);
        timer = 0;
        if (noMotion || !inView || nM < 2) { modsWrap.classList.remove("is-auto"); return; }
        var wait = holdUntil - Date.now();
        if (hovering || focusIn || document.hidden || document.documentElement.classList.contains("no-scroll") || wait > 0) {
          modsWrap.classList.remove("is-auto");
          timer = setTimeout(schedule, Math.max(400, Math.min(wait, 2000)));
          return;
        }
        modsWrap.classList.add("is-auto"); // the current name fills up while it waits
        timer = setTimeout(function () { go(cur + 1); schedule(); }, AUTO);
      };
      var zoom = function () {
        if (!canZoom) return;
        var html = document.documentElement;
        var all = mods.map(function (m) { return { src: m.src, caption: captionOf(m.src) || m.label || "" }; });
        html.classList.add("no-scroll");
        schedule();
        openLightbox(all, name || "Screens", cur, function (at) {
          html.classList.remove("no-scroll");
          go(at, true);
        }, "web");
      };
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { inView = en[0].isIntersecting; schedule(); }, { threshold: 0.35 }).observe(strip);
      }
      if (hoverable) {
        strip.addEventListener("pointerenter", function () { hovering = true; schedule(); });
        strip.addEventListener("pointerleave", function () { hovering = false; schedule(); });
      }
      modsWrap.addEventListener("focusin", function (e) { focusIn = e.target.matches(":focus-visible"); schedule(); });
      modsWrap.addEventListener("focusout", function () { focusIn = false; schedule(); });
      modsWrap.addEventListener("keydown", function (e) {
        if (!isArrow(e)) return;
        e.preventDefault();
        go(cur + (e.key === "ArrowRight" ? 1 : -1), true);
        var f = document.activeElement;
        if (f && f.classList.contains("sl-pill")) pills[cur].focus();
      });
      // a sideways swipe on a touch screen flips to the next or previous screen
      var sx = 0, sy = 0, sid = null;
      strip.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse") return;
        sid = e.pointerId; sx = e.clientX; sy = e.clientY;
      });
      strip.addEventListener("pointerup", function (e) {
        if (e.pointerId !== sid) return;
        sid = null;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        swiped = true;
        setTimeout(function () { swiped = false; }, 350);
        go(cur + (dx < 0 ? 1 : -1), true);
      });
      strip.addEventListener("pointercancel", function () { sid = null; });
      go(0);
    }

    // the way out: the whole project in its popup, and its code
    var total = pIndex >= 0 ? shotCount(P) : 0;
    var endBtns = [];
    if (pIndex >= 0) {
      endBtns.push(h("button", { type: "button", class: "btn", onclick: function () { openProject(pIndex); } },
        total > 1 ? "See all " + total + " screens" : "See the project", icon("arrow")));
    }
    if (has(P.code)) endBtns.push(h("a", { class: "btn btn-ghost", href: P.code, target: "_blank", rel: "noopener" }, "View code ", icon("arrow")));
    var end = endBtns.length ? h("div", { class: "sl-end reveal" }, endBtns) : null;
    if (modsWrap || end) sec.appendChild(h("div", { class: "container sl-block sl-mods" },
      modsWrap ? head(has(D.modulesLabel) ? D.modulesLabel : "Every module", D.modulesTitle) : null, modsWrap, end));

    if (!sec.children.length) { sec.remove(); return null; }

    /* the scroll-driven parts, each frame */
    function playOpen(vh, y) {
      var top = docTop(open.el) - y, height = open.el.offsetHeight;
      if (top > vh || top + height < 0) return;
      var p = clamp01(-top / Math.max(1, height - vh)), key = p.toFixed(4);
      if (key === open.key) return;
      open.key = key;
      var e1 = open.keep ? 0 : smooth(clamp01(p / 0.36)), e2 = smooth(clamp01(p / 0.6));
      // the name rises and fades, while the window stands up and grows to fill the screen
      // (on a phone with room for both, the name stays and the window stands up right under it)
      open.copy.style.opacity = e1 ? (1 - e1).toFixed(3) : "";
      open.copy.style.transform = e1 ? "translate3d(0," + (-e1 * vh * 0.1).toFixed(1) + "px,0) scale(" + (1 - 0.07 * e1).toFixed(4) + ")" : "";
      open.copy.style.visibility = e1 >= 1 ? "hidden" : "";
      var ty = (open.keep ? 1 : 1 - e2) * open.drop;
      open.wrap.style.transform = ty ? "translate3d(0," + ty.toFixed(1) + "px,0)" : "";
      open.device.style.transform = e2 < 1 ? "rotateX(" + (50 * (1 - e2)).toFixed(2) + "deg) scale(" + (0.72 + 0.28 * e2).toFixed(4) + ")" : "";
      open.glow.style.opacity = (0.3 + 0.7 * e2).toFixed(3);
      // its screens change one after another
      open.shots.forEach(function (img, i) { if (i) img.style.opacity = clamp01((p - open.at[i]) / 0.05).toFixed(3); });
      // and the facts float in around it
      open.facts.forEach(function (f, i) {
        var a = smooth(clamp01((p - 0.72 - i * 0.07) / 0.09));
        f.style.opacity = a.toFixed(3);
        f.style.transform = a < 1 ? "translate3d(0," + ((1 - a) * 16).toFixed(1) + "px,0) scale(" + (0.92 + 0.08 * a).toFixed(3) + ")" : "";
      });
    }
    function playChapter(vh, y) {
      var top = docTop(chapter.el) - y, height = chapter.el.offsetHeight;
      if (top > vh || top + height < 0) return;
      // the word is whole by the time it reaches the middle of the screen
      var k = smooth(clamp01((vh - (top + height * 0.45)) / (vh * 0.5))).toFixed(3);
      if (k !== chapter.key) { chapter.key = k; chapter.el.style.setProperty("--t", k); }
      chapter.ruler.style.transform = "translate3d(" + (-(vh - top) * 0.15).toFixed(1) + "px,0,0)";
    }
    // The tour plays by itself while it's on screen (scrolling just brings it into view): the camera
    // zooms in on each point in turn and stays long enough to read its label, then glides on. Computers
    // and tablets end on the whole screen with every label joined to its point, then it all starts over.
    // It stops when scrolled away (and goes on from there when back), and the buttons under it pause it,
    // step back or on, or jump to a point (each point's bar fills up while it shows).
    function autoplay(playBtn, prevBtn, nextBtn) {
      var at = -1, shown = !("IntersectionObserver" in window), paused = false;
      var timer = 0, started = 0, left = 0;
      function stops() { return tour.n + (onPhone() ? 0 : 1); } // the points, then (computers) the whole screen
      // time to read a point: about 15 letters a second after the camera arrives, between 4.5s and 8s
      function holdFor(i) {
        if (i >= tour.n) return 6500;
        var q = tour.pts[i], letters = String(q.title || "").length + String(q.text || "").length;
        return Math.round(Math.max(4500, Math.min(8000, 1800 + letters * 55)));
      }
      function go(i) {
        var all = stops();
        started = 0;
        at = ((i % all) + all) % all;
        if (at >= tour.n) step(tour.n, true); else step(at + 1, false);
        left = holdFor(at);
        tour.segs.forEach(function (s, k) {
          s.classList.toggle("is-done", at >= tour.n || k < at);
          s.classList.remove("is-now");
          s.removeAttribute("aria-current");
          if (k !== at) return;
          s.style.setProperty("--hold", left + "ms");
          void s.offsetWidth; // so its bar starts filling from empty again
          s.classList.add("is-now");
          s.setAttribute("aria-current", "step");
        });
        run();
      }
      // counts down what's showing, if the tour is playing; the countdown keeps what's left when it stops
      function run() {
        clearTimeout(timer);
        if (started) { left = Math.max(400, left - (Date.now() - started)); started = 0; }
        var on = shown && !paused && !document.hidden;
        tour.ctrl.classList.toggle("is-held", !on); // the bar stops filling
        tour.ctrl.classList.toggle("is-paused", paused); // the button shows play
        if (!on) return;
        if (at < 0) { go(0); return; } // first time on screen
        started = Date.now();
        timer = setTimeout(function () { go(at + 1); }, left);
      }
      function stopCount() { if (started) run(); }
      playBtn.addEventListener("click", function () {
        paused = !paused;
        playBtn.setAttribute("aria-pressed", String(paused));
        playBtn.setAttribute("aria-label", paused ? "Play the tour" : "Pause the tour");
        run();
      });
      prevBtn.addEventListener("click", function () { go(at < 0 ? stops() - 1 : at - 1); });
      nextBtn.addEventListener("click", function () { go(at + 1); });
      tour.segs.forEach(function (s, k) { s.addEventListener("click", function () { go(k); }); });
      document.addEventListener("visibilitychange", function () { if (document.hidden) stopCount(); else run(); });
      if (!shown) {
        // on screen: once the screen part is in the middle of the view (not just peeking in at an edge)
        new IntersectionObserver(function (entries) {
          var was = shown;
          shown = entries[entries.length - 1].isIntersecting;
          if (shown !== was) { if (shown) run(); else stopCount(); }
        }, { rootMargin: "-30% 0px -30% 0px" }).observe(tour.stage);
      }
      // a phone turned sideways (or a window narrowed) may have one stop less
      tour.fit = function () { if (at >= stops()) go(0); };
      run();
    }
    // light up the first "count" points (the last of them is the current one). Zoomed in, only the
    // current label's line shows (the other points may be out of the picture); pulled back (wide),
    // every label is joined to its point again
    function step(count, wide) {
      wide = !!wide;
      if (count === tour.count && wide === tour.wide) return;
      tour.count = count;
      tour.wide = wide;
      tour.stage.classList.toggle("is-wide", wide);
      tour.dots.forEach(function (d, i) {
        var on = i < count, now = moving && !wide && i === count - 1;
        [d, tour.cards[i]].forEach(function (el) {
          el.classList.toggle("is-on", on);
          el.classList.toggle("is-now", now);
        });
        tour.paths[i].classList.toggle("is-on", moving && !wide ? now : on);
        tour.paths[i].classList.toggle("is-now", now);
      });
      pan();
    }
    // As each point lights up, the frame zooms in on it like a camera, close enough that its buttons and
    // words can be read, then glides on to the next one. Phones: the screen fills the frame's height,
    // and zoomed in, about a fifth of its width fills the frame (ZOOM_SHARE). Computers and tablets:
    // about twice as close, but no closer than the picture stays sharp (deskZoom).
    var ZOOM_SHARE = 0.2;
    function deskZoom(cw) {
      return Math.max(1.6, Math.min(2.2, (tour.img.naturalWidth || 2000) * 1.1 / cw));
    }
    function pan() {
      if (!moving) { tour.canvas.style.transform = ""; tour.canvas.style.removeProperty("--z"); return; }
      var cw = tour.canvas.offsetWidth, ch = tour.canvas.offsetHeight, vw = tour.view.clientWidth, vh = tour.view.clientHeight;
      if (!cw || !vw) return;
      var q = tour.pts[Math.max(0, tour.count - 1)];
      var z = 1; // before the first point, and pulled back at the end, the whole screen shows
      if (tour.count > 0 && !tour.wide) z = onPhone() ? Math.max(1, vw / ZOOM_SHARE / cw) : deskZoom(cw);
      // the point goes to the middle of the frame, unless that would show past the screen's edges
      var tx = Math.max(vw - cw * z, Math.min(0, vw / 2 - q.x / 100 * cw * z));
      var ty = Math.max(vh - ch * z, Math.min(0, vh / 2 - q.y / tour.crop / 100 * ch * z));
      tour.canvas.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) scale(" + z.toFixed(3) + ")";
      tour.canvas.style.setProperty("--z", z.toFixed(3)); // keeps the dots their usual size (style.css)
      tour.zoom.textContent = z.toFixed(1) + "×";
      // a point right by the screen's edge: its focus box (72 x 48) moves in just enough to stay in the frame
      var sx = tx + q.x / 100 * cw * z, sy = ty + q.y / tour.crop / 100 * ch * z;
      tour.dots.forEach(function (d, i) {
        var cur = tour.count > 0 && i === tour.count - 1;
        d.style.setProperty("--nx", cur ? Math.max(40 - sx, Math.min(0, vw - 40 - sx)).toFixed(1) + "px" : "0px");
        d.style.setProperty("--ny", cur ? Math.max(28 - sy, Math.min(0, vh - 28 - sy)).toFixed(1) + "px" : "0px");
      });
      if (!onPhone()) follow();
    }
    // the lines from each label to its point (computers and tablets), drawn to where each point is on
    // screen right now: while the camera glides, the lines are redrawn every frame so they stay on it
    function lines() {
      if (!tour || onPhone()) return;
      var st = tour.stage, W = st.clientWidth, H = st.clientHeight;
      if (!W) return;
      tour.svg.setAttribute("width", W);
      tour.svg.setAttribute("height", H);
      tour.svg.setAttribute("viewBox", "0 0 " + W + " " + H);
      var cam = { z: 1, x: 0, y: 0 }, tf = getComputedStyle(tour.canvas).transform;
      if (tf && tf !== "none" && window.DOMMatrixReadOnly) {
        var m = new DOMMatrixReadOnly(tf);
        cam = { z: m.a, x: m.e, y: m.f };
      }
      var v = offsetIn(tour.view, st), cw = tour.canvas.offsetWidth, ch = tour.canvas.offsetHeight;
      tour.pts.forEach(function (q, i) {
        // from the middle of the label's edge facing the screen, a short way straight on, then to the point
        var card = tour.cards[i], top = card.classList.contains("sl-card-t");
        var c = offsetIn(card, st);
        var ax = c[0] + card.offsetWidth / 2, ay = top ? c[1] + card.offsetHeight : c[1], by = ay + (top ? 16 : -16);
        var dx = v[0] + cam.x + q.x / 100 * cw * cam.z, dy = v[1] + cam.y + q.y / tour.crop / 100 * ch * cam.z;
        tour.paths[i].setAttribute("d", "M" + ax.toFixed(1) + " " + ay.toFixed(1) + "V" + by.toFixed(1) + "L" + dx.toFixed(1) + " " + dy.toFixed(1));
      });
    }
    var followUntil = 0, followRaf = 0;
    function follow() { // redraws the lines until the camera has arrived (its glide takes 1.2s, style.css)
      followUntil = Date.now() + 1350;
      if (followRaf) return;
      followRaf = requestAnimationFrame(function tick() {
        lines();
        followRaf = Date.now() < followUntil ? requestAnimationFrame(tick) : 0;
      });
    }
    function layout() {
      if (open && moving) {
        // the window starts just under the name, and rises from there
        var under = open.copy.offsetTop + open.copy.offsetHeight + window.innerHeight * 0.04;
        open.drop = Math.max(0, under - open.wrap.offsetTop);
        // phones: if the name, the window and the facts all fit (above the tab bar), the name stays
        open.keep = onPhone() && under + open.wrap.offsetHeight <= window.innerHeight - 96;
        open.key = "";
      }
      if (tour) {
        var ar = (tour.img.naturalWidth || 2000) / ((tour.img.naturalHeight || 1192) * tour.crop);
        tour.stage.style.setProperty("--ar", ar.toFixed(4));
        tour.canvas.style.width = moving && onPhone() ? Math.ceil(Math.max(tour.view.clientWidth, tour.view.clientHeight * ar)) + "px" : "";
        if (!moving) step(tour.n, true);
        if (tour.fit) tour.fit();
        pan();
        lines();
      }
      if (chapter) chapter.key = "";
    }
    var lastNow = -1;
    function frame(now) {
      if (!moving || now === lastNow) return;
      lastNow = now;
      var vh = window.innerHeight, y = window.scrollY;
      if (open) playOpen(vh, y);
      if (chapter) playChapter(vh, y);
    }
    return { frame: frame, layout: layout };
  }

  /* ---------- section entrances (the motion itself is in style.css, under "section entrances") ---------- */
  // the Contact headline: words come in one by one
  [$("#contact-title")].forEach(function splitHeadline(hl) {
    if (!hl || noMotion) return;
    var n = 0;
    (function walk(parent) {
      Array.prototype.slice.call(parent.childNodes).forEach(function (node) {
        if (node.nodeType === 1) { walk(node); return; }
        if (node.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        node.textContent.split(/( +)/).forEach(function (part) {
          if (!part) return;
          if (/^ +$/.test(part)) frag.appendChild(document.createTextNode(part));
          else frag.appendChild(h("span", { class: "w", style: "--i:" + n++ }, part));
        });
        parent.replaceChild(frag, node);
      });
    })(hl);
  });

  // the Home headline and the section headings (Work, Services, About): each word slides up from behind its line
  [$("#headline")].concat($all(".stage .display-2")).forEach(function (hl) {
    if (!hl) return;
    if (noMotion) return;
    var n = 0;
    (function walk(parent) {
      Array.prototype.slice.call(parent.childNodes).forEach(function (node) {
        if (node.nodeType === 1) { walk(node); return; }
        if (node.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else frag.appendChild(h("span", { class: "mw" }, h("span", { class: "mi", style: "--i:" + n++ }, part)));
        });
        parent.replaceChild(frag, node);
      });
    })(hl);
  });

  // a running number for things that come in one after another
  function stagger(items) { items.forEach(function (el, i) { el.style.setProperty("--i", i); }); }
  stagger($all(".filter", filtersEl));
  $all(".service-points").forEach(function (ul) { stagger($all("li", ul)); });
  stagger($all("#about-text > *"));
  stagger($all("#stats .stat"));
  stagger($all("#skills li"));

  // the numbers in About count up from zero when they come into view
  function countUp(box, wait) {
    if (noMotion) return;
    $all("dd", box).forEach(function (dd, k) {
      var m = /^(\d+)(.*)$/.exec(dd.textContent.trim());
      if (!m || +m[1] < 2) return;
      var end = +m[1], rest = m[2], start = 0, dur = 1500;
      dd.textContent = "0" + rest;
      setTimeout(function () {
        requestAnimationFrame(function step(now) {
          if (!start) start = now;
          var p = Math.min(1, (now - start) / dur);
          dd.textContent = Math.round(end * (1 - Math.pow(2, -10 * p))) + rest; // fast at first, then slowing down
          if (p < 1) requestAnimationFrame(step); else dd.textContent = end + rest;
        });
      }, wait + 150 + k * 110);
    });
  }

  // Each part comes in the first time it scrolls into view, one at a time: parts that show up
  // together (side by side, after a jump from the menu, on a tall screen, or while scrolling fast)
  // queue up in reading order, top to bottom and left to right, and each starts STEP ms after the
  // one before. Something scrolled into view on its own comes in right away, and a part that has
  // already left the screen by its turn (passed on the way down a long jump) is simply shown,
  // without holding up the ones after it.
  var STEP = 260, queue = [], pumpTimer = 0, lastStart = -1e9;
  function onScreen(el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; }
  function bringIn(t) {
    t.classList.add("in");
    if (t.id === "stats") countUp(t, 0);
  }
  function pump() {
    pumpTimer = 0;
    while (queue.length) {
      if (!onScreen(queue[0])) { bringIn(queue.shift()); continue; }
      var now = performance.now(), due = lastStart + STEP;
      if (now < due) { pumpTimer = setTimeout(pump, due - now); return; }
      lastStart = now;
      bringIn(queue.shift());
    }
  }
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.filter(function (en) { return en.isIntersecting; }).sort(function (a, b) {
      var ra = a.boundingClientRect, rb = b.boundingClientRect;
      return Math.abs(ra.top - rb.top) > 120 ? ra.top - rb.top : ra.left - rb.left; // side by side: left first
    }).forEach(function (en) {
      io.unobserve(en.target);
      queue.push(en.target);
    });
    if (!pumpTimer) pump();
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;

  function observeReveals() {
    if (!io) { // very old browsers: just show everything
      if (!("IntersectionObserver" in window)) $all(".reveal, .stage").forEach(function (el) { el.classList.add("in"); });
      return; // otherwise the watcher isn't set up yet, and the call just below picks these up
    }
    $all(".reveal:not(.in), .stage:not(.in)").forEach(function (el) { io.observe(el); });
  }
  observeReveals();

  // Your name at the very bottom sits right on the page's last edge, where the watcher above (which
  // waits until things are a little way up the screen) may never see it, so it starts as soon as it peeks in.
  if (io) {
    var footIo = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      footWord.classList.add("in");
      footIo.disconnect();
      io.unobserve(footWord);
    });
    footIo.observe(footWord);
  }

  /* ---------- the opening animation, then Home comes in ----------
     index.html decides whether the opening plays (once per visit, never for people who ask for less
     motion). A streak of light, your name closing in on it, then the screen splits open along the line
     and Home's entrance starts underneath. A click, tap, key press or scroll skips straight to the end. */
  var root = document.documentElement;
  var heroStarted = false;
  function heroGo(afterIntro) {
    if (heroStarted) return;
    heroStarted = true;
    root.classList.add("hero-go");
    if (afterIntro) document.dispatchEvent(new CustomEvent("page:reveal")); // the background's opening wave
  }
  window.siteReady = true; // tells index.html's backup plan that everything is in hand
  var intro = $("#intro");
  if (intro && root.classList.contains("intro-on") && !noMotion) {
    // The pitch, from "intro" in content.js: the question, the answers that get crossed out, then your
    // promise (word by word, *starred* words in lime) signed with your name and role.
    var IN = S.intro || {};
    var question = has(IN.question) ? IN.question : "Still running your business on";
    var pains = (IN.pains && IN.pains.length ? IN.pains : ["spreadsheets?", "paperwork?", "copy & paste?"]).filter(has).slice(0, 4);
    var promise = has(IN.promise) ? IN.promise : "Let's *automate* it.";
    var promiseWords = [], wi = 0;
    String(promise).split("*").forEach(function (seg, n) {
      seg.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { promiseWords.push(" "); return; }
        promiseWords.push(h("span", { class: "iq-w", style: "--i:" + wi++ }, h("span", { class: "iq-wi" }, n % 2 ? h("em", null, part) : part)));
      });
    });
    // the timing follows how many answers there are (in seconds from the start). Each answer gets
    // 0.55s before the next one pushes it out: the "iq-pain" steps in style.css are built around that.
    var painGap = 0.55, firstPain = 0.35;
    var qOut = pains.length ? firstPain + (pains.length - 1) * painGap + 0.8 : (has(question) ? 1 : 0);
    var aIn = qOut + 0.1, introLength = aIn + 1.55;
    intro.style.setProperty("--q-out", qOut.toFixed(2) + "s");
    intro.style.setProperty("--a-in", aIn.toFixed(2) + "s");
    intro.style.setProperty("--len", introLength.toFixed(2) + "s");
    $("#intro-stage").appendChild(h("div", { class: "iq" },
      (has(question) || pains.length) ? h("div", { class: "iq-q" },
        has(question) ? h("p", { class: "iq-kicker" }, question) : null,
        pains.length ? h("p", { class: "iq-pains" }, pains.map(function (p, k) {
          return h("span", { class: "iq-pain", style: "--k:" + k }, h("span", { class: "iq-word" }, p, h("i", { class: "iq-strike" })));
        })) : null) : null,
      h("div", { class: "iq-a" },
        h("p", { class: "iq-promise" }, promiseWords),
        h("p", { class: "iq-sign" }, h("b", null, S.name || "")))));
    if (window.matchMedia && window.matchMedia("(hover: none)").matches) $("#intro-skip").textContent = "Tap to skip";

    var introPlaying = false, introLeft = false, introTimer = 0;
    var leaveIntro = function () {
      if (introLeft) return;
      introLeft = true;
      clearTimeout(introTimer);
      window.removeEventListener("keydown", leaveIntro);
      window.removeEventListener("wheel", leaveIntro);
      // a lime wipe sweeps up over everything, then on up and away, uncovering Home as it comes in
      intro.classList.add("is-leaving");
      setTimeout(function () { heroGo(true); }, 420);
      try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
      setTimeout(function () { intro.remove(); root.classList.remove("intro-on"); }, 1150);
    };
    var playIntro = function () {
      if (introPlaying) return;
      introPlaying = true;
      requestAnimationFrame(function () {
        intro.classList.add("is-play");
        introTimer = setTimeout(leaveIntro, Math.round(introLength * 1000));
      });
    };
    // starts once the fonts are in (so the name doesn't change shape halfway), but never waits long for them
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(playIntro);
    setTimeout(playIntro, 900);
    intro.addEventListener("click", leaveIntro);
    window.addEventListener("keydown", leaveIntro);
    window.addEventListener("wheel", leaveIntro, { passive: true });
  } else {
    // no opening: Home comes in right away (after one frame, so its starting state is on screen first)
    requestAnimationFrame(function () { requestAnimationFrame(function () { heroGo(false); }); });
  }

  /* ---------- Home: the 3D screenshots flatten out as you scroll down to them, and lean toward the mouse ---------- */
  (function heroMotion() {
    var scene = $(".hv-scene");
    if (!scene || noMotion) return;
    var phone = window.matchMedia && window.matchMedia("(max-width: 760px)");
    var tx = 0, ty = 0, mx = 0, my = 0, raf = 0;
    function frame() {
      raf = 0;
      var r = heroVisual.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return; // off screen: nothing to do
      // 0 while the screenshots sit low on the screen, 1 once their top has risen to a fifth of the way down
      var top = r.top + window.scrollY, end = Math.max(1, top - vh * 0.2);
      var p = Math.max(0, Math.min(1, window.scrollY / end));
      p = 1 - Math.pow(1 - p, 2); // eases out
      mx += (tx - mx) * 0.08; my += (ty - my) * 0.08;
      var base = phone && phone.matches ? 14 : 18;
      scene.style.transform = "rotateX(" + (base * (1 - p) - my * 4).toFixed(2) + "deg) rotateY(" + (mx * 7).toFixed(2) +
        "deg) scale(" + (0.96 + 0.04 * p).toFixed(4) + ")";
      if (Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    if (hoverable) {
      window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;
        kick();
      }, { passive: true });
      root.addEventListener("mouseleave", function () { tx = ty = 0; kick(); });
    }
    kick();
  })();

  /* ---------- scrolling like a film ----------
     As you scroll down: the headline drifts back and fades while the screenshots rise over it; each
     section sinks back and dims as it leaves the top of the screen, like the end of a scene, while a
     streak of light draws across the top of the next one; the project screenshots and your photo move
     at a slightly different speed from the page, for depth; the About text lights up word by word as
     you read down; and the strip of tools leans with the speed of your scrolling. On computers with a
     mouse or trackpad the page also glides to a stop instead of jumping, and menu links glide to their
     section. All of it is off for people whose device asks for less motion. */
  var cinema = (function cinemaScroll() {
    if (noMotion) return null;
    root.classList.add("fx");
    function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function smooth(t) { return t * t * (3 - 2 * t); }
    var phone = window.matchMedia && window.matchMedia("(max-width: 760px)");
    var heroCopy = $(".hero-copy");
    var scenes = $all("main > section").map(function (el) { return { el: el, off: 0, key: "" }; });
    // the streaks of light along the top of the sections after the first
    var lines = ["#services", "#about", "#contact"].map(function (sel) {
      var sec = $(sel);
      if (!sec) return null;
      var line = h("div", { class: "scene-line", "aria-hidden": "true" });
      sec.insertBefore(line, sec.firstChild);
      var scene = scenes.filter(function (s) { return s.el === sec; })[0];
      return { el: line, scene: scene, key: "" };
    }).filter(Boolean);
    var marquee = $(".marquee");
    var portraitFrame = $(".portrait-frame"), portraitImg = portraitFrame ? $("img", portraitFrame) : null;
    // the About text, one word at a time (links and emphasis inside it are kept)
    var aboutBox = $("#about-text"), words = [];
    if (aboutBox) {
      var walker = document.createTreeWalker(aboutBox, NodeFilter.SHOW_TEXT), textNodes = [], tn;
      while ((tn = walker.nextNode())) textNodes.push(tn);
      textNodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = h("span", { class: "lw" }, part);
          w._o = -1;
          words.push(w);
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      });
      if (words.length) aboutBox.classList.add("is-scrub");
    }

    var lastNow = -1, lastY = window.scrollY, lastT = 0, vel = 0, raf = 0, heroKey = "", skewKey = "";
    function update(now) {
      if (now === lastNow) return; // already done this frame
      lastNow = now;
      var vh = window.innerHeight, y = window.scrollY, isPhone = phone && phone.matches;

      // read everything first …
      scenes.forEach(function (s) { s.r = s.el.getBoundingClientRect(); });
      var pars = $all("#projects .shot-par").map(function (el) { return { el: el, r: el.parentNode.getBoundingClientRect() }; });
      var pr = portraitImg ? portraitFrame.getBoundingClientRect() : null;
      var ar = words.length ? aboutBox.getBoundingClientRect() : null;

      // … then move things
      // the headline: drifts down more slowly than the page, shrinks a touch and fades out
      if (heroCopy) {
        var hp = clamp01(y / (vh * 0.75));
        var hk = hp.toFixed(3);
        if (hk !== heroKey) {
          heroKey = hk;
          heroCopy.style.transform = hp ? "translate3d(0," + (y * (isPhone ? 0.22 : 0.34)).toFixed(1) + "px,0) scale(" + (1 - 0.06 * hp).toFixed(4) + ")" : "";
          heroCopy.style.opacity = hp ? (1 - smooth(hp)).toFixed(3) : "";
        }
      }
      // each section sinks back and dims as its bottom rises from 60% of the way down to the top
      scenes.forEach(function (s) {
        var bottom = s.r.bottom - s.off, span = vh * 0.6;
        var e = smooth(clamp01((span - bottom) / span));
        var k = e.toFixed(3);
        if (k === s.key) return;
        s.key = k;
        // (it shrinks toward its own bottom edge, so it never overlaps the section coming up under it)
        s.el.style.transform = e ? "scale(" + (1 - 0.08 * e).toFixed(4) + ")" : "";
        s.el.style.opacity = e ? (1 - 0.78 * e).toFixed(3) : "";
      });
      // the streak of light draws out from the middle as its section comes up to the middle of the screen
      lines.forEach(function (l) {
        var top = l.scene.r.top - l.scene.off;
        var e = smooth(clamp01((vh * 0.96 - top) / (vh * 0.5)));
        var k = e.toFixed(3);
        if (k === l.key) return;
        l.key = k;
        l.el.style.transform = "scaleX(" + k + ")";
        l.el.style.opacity = k;
      });
      // the project screenshots float a little faster than their frames
      pars.forEach(function (p) {
        var c = Math.max(-1, Math.min(1, (p.r.top + p.r.height / 2 - vh / 2) / vh));
        p.el.style.transform = "translate3d(0," + (c * 34).toFixed(1) + "px,0)";
      });
      // your photo moves a little slower than its frame, like looking through a window
      if (pr && pr.bottom > -100 && pr.top < vh + 100) {
        var pc = Math.max(-1, Math.min(1, (pr.top + pr.height / 2 - vh / 2) / vh));
        portraitImg.style.translate = "0 " + (-pc * pr.height * 0.065).toFixed(1) + "px";
      }
      // the About text lights up word by word while it moves from near the bottom to the middle of the screen
      if (ar && ar.bottom > -50 && ar.top < vh + 50) {
        var lit = clamp01((vh * 0.88 - ar.top) / (vh * 0.36)) * (words.length + 3);
        words.forEach(function (w, i) {
          var o = Math.round((0.16 + 0.84 * clamp01(lit - i)) * 100) / 100;
          if (o !== w._o) { w._o = o; w.style.opacity = o; }
        });
      }
      // the tools strip leans with scrolling speed, and straightens up when you stop
      var dt = lastT ? now - lastT : 0;
      var v = dt > 0 && dt < 120 ? (y - lastY) / dt : 0;
      vel += (v - vel) * Math.min(1, dt / 90);
      lastY = y; lastT = now;
      if (marquee) {
        var sk = Math.max(-9, Math.min(9, -vel * 3.2));
        if (Math.abs(sk) < 0.05) sk = 0;
        var skk = sk.toFixed(2);
        if (skk !== skewKey) { skewKey = skk; marquee.style.transform = sk ? "skewX(" + skk + "deg)" : ""; }
      }
      // keep going a little after the scrolling stops, so the lean eases back
      if (Math.abs(vel) > 0.004 && !raf) raf = requestAnimationFrame(tick);
    }
    function tick(now) { raf = 0; update(now); }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    window.addEventListener("load", kick);
    kick();

    // where a link to #section lands: the section's start, less the room the page keeps for the top bar
    function targetY(el) {
      if (el === document.body) return 0;
      var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      var margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      return Math.max(0, docTop(el) - pad - margin);
    }
    var api = { update: update, glideTo: null };
    // links to a section on this page go there smoothly (by the glide below when there is one)
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || a.classList.contains("skip-link")) return;
      var id = a.getAttribute("href").slice(1);
      var el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      if (api.glideTo) api.glideTo(function () { return targetY(el); }); // re-aimed every frame, in case pictures load on the way
      else window.scrollTo({ top: targetY(el), behavior: "smooth" });
      if (history.pushState) history.pushState(null, "", "#" + id);
    });
    return api;
  })();

  /* the round "proof" seal beside the Past projects heading: its words come from content.js; its ring turns
     a full turn every 16 seconds by itself, faster while you scroll (backwards when you scroll up) or point
     at it, and with a mouse it leans toward the pointer as it comes near */
  (function seal() {
    var badge = $(".spin-badge");
    if (!badge) return;
    var ring = $(".spin-ring", badge), core = $(".spin-core", badge), words = $("textPath", badge);
    if (words && has(S.workBadge)) {
      var line = String(S.workBadge).replace(/\s+$/, "") + " ";
      words.textContent = line;
      // a longer line gets smaller letters, so it still fits once around
      $("text", badge).style.fontSize = Math.min(11, 272 / (line.length * 0.78)).toFixed(2) + "px";
    }
    if (noMotion || !ring) return;
    badge.classList.add("is-live");
    var angle = 0, speed = 1, lastY = window.scrollY, lastT = 0, raf = 0, onScreen = false, hover = false;
    var mx = 0, my = 0, tx = 0, ty = 0, REACH = 150;
    function frame(now) {
      raf = 0;
      var dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;
      var y = window.scrollY, dy = y - lastY;
      lastY = y;
      var want = (hover ? 4 : 1) + Math.max(-14, Math.min(14, dy / dt * 6));
      speed += (want - speed) * Math.min(1, dt / 240);
      angle = (angle + speed * dt * 0.0225) % 360; // 0.0225 degrees a millisecond = one turn in 16 seconds
      ring.style.transform = "rotate(" + angle.toFixed(2) + "deg)";
      var k = Math.min(1, dt / 120);
      tx += (mx - tx) * k; ty += (my - ty) * k;
      if (Math.abs(tx) < 0.05 && !mx) tx = 0;
      if (Math.abs(ty) < 0.05 && !my) ty = 0;
      badge.style.translate = tx || ty ? tx.toFixed(2) + "px " + ty.toFixed(2) + "px" : "";
      if (core) core.style.translate = tx || ty ? (tx * 0.7).toFixed(2) + "px " + (ty * 0.7).toFixed(2) + "px" : "";
      if (onScreen) raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen && !raf) { lastT = 0; lastY = window.scrollY; raf = requestAnimationFrame(frame); }
    }).observe(badge);
    if (!hoverable) return;
    window.addEventListener("pointermove", function (e) {
      if (!onScreen) return;
      var r = badge.getBoundingClientRect(), half = r.width / 2;
      var dx = e.clientX - (r.left + half - tx), dy = e.clientY - (r.top + half - ty);
      var d = Math.sqrt(dx * dx + dy * dy);
      var pull = d < half + REACH ? 0.3 * Math.min(1, 1 - (d - half) / REACH) : 0; // strongest over it, fading out around it
      mx = dx * pull; my = dy * pull;
    }, { passive: true });
    document.addEventListener("pointerleave", function () { mx = my = 0; });
    badge.addEventListener("pointerenter", function () { hover = true; });
    badge.addEventListener("pointerleave", function () { hover = false; });
  })();

  /* the glide: with a mouse wheel or trackpad, the page eases to a stop instead of jumping in steps */
  (function glide() {
    if (!cinema || !hoverable) return; // phones and tablets keep their own, natural scrolling
    var cur = window.scrollY, target = cur, raf = 0, last = 0, setY = -1, run = null;
    function maxY() { return Math.max(0, document.documentElement.scrollHeight - window.innerHeight); }
    function ease(t) { return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2; }
    function frame(now) {
      raf = 0;
      var dt = last ? Math.min(50, now - last) : 16.7;
      last = now;
      if (run) { // gliding to a section after a menu link
        if (run.t0 === null) run.t0 = now;
        run.to = Math.min(maxY(), run.aim());
        var t = Math.min(1, (now - run.t0) / run.dur);
        cur = run.from + (run.to - run.from) * ease(t);
        target = cur;
        if (t >= 1) run = null;
      } else {
        cur += (target - cur) * (1 - Math.exp(-dt / 140));
        if (Math.abs(target - cur) < 0.4) cur = target;
      }
      setY = cur;
      window.scrollTo({ top: cur, behavior: "instant" });
      cinema.update(now); // in the same frame, so nothing trails behind the page
      if (run || cur !== target) raf = requestAnimationFrame(frame); else last = 0;
    }
    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; run = null; }
    // a box inside the page that can still scroll that way itself (like the message field) keeps the wheel
    function scrollsInside(el, dy) {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        var oy = getComputedStyle(el).overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1 &&
          (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
      }
      return false;
    }
    window.addEventListener("wheel", function (e) {
      if (e.ctrlKey || e.defaultPrevented) return; // pinch or Ctrl + wheel zooms
      if (root.classList.contains("no-scroll") || root.classList.contains("intro-on")) return; // a popup is open
      var dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
      if (Math.abs(e.deltaX) > Math.abs(dy) || scrollsInside(e.target, dy)) return;
      e.preventDefault();
      if (!raf) { cur = target = window.scrollY; last = 0; }
      run = null;
      target = Math.max(0, Math.min(maxY(), target + dy));
      start();
    }, { passive: false });
    // the keyboard, the scroll bar or the browser moved the page: let go and pick up from there next time
    window.addEventListener("scroll", function () {
      if (raf && Math.abs(window.scrollY - setY) > 2) stop();
      if (!raf) cur = target = window.scrollY;
    }, { passive: true });
    cinema.glideTo = function (aim) {
      cur = window.scrollY;
      var dist = Math.abs(aim() - cur);
      if (dist < 2) return;
      run = { from: cur, to: cur, aim: aim, t0: null, dur: Math.min(1800, 650 + Math.sqrt(dist) * 20) };
      start();
    };
  })();

  /* the project spotlights' scenes play as the page scrolls, in the same frame as the glide above */
  (function spotlightMotion() {
    if (!spots.length) return;
    var raf = 0;
    function frame(now) { spots.forEach(function (s) { s.frame(now); }); }
    function kick() { if (!raf) raf = requestAnimationFrame(function (now) { raf = 0; frame(now); }); }
    function relayout() { spots.forEach(function (s) { s.layout(); }); kick(); }
    window.addEventListener("resize", relayout);
    window.addEventListener("load", relayout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    spots.forEach(function (s) { s.layout(); });
    if (!cinema) return; // less motion: it's all simply laid out
    var update = cinema.update;
    cinema.update = function (now) { update(now); frame(now); };
    window.addEventListener("scroll", kick, { passive: true });
    kick();
  })();

  /* ---------- Interactive background (behind the whole page) ----------
     A field of dots that moves aside under the mouse (with a soft glow), ripples out from every
     click or tap, and gently breathes on its own. The pastel blobs drift a little with the mouse
     and the Home buttons lean toward it. The background stays put while the page scrolls over it.
     It pauses while a project is open or the tab is hidden, and slows to 30 frames a second when
     nothing but the breathing is moving. */
  (function pageField() {
    var bg = $(".backdrop"), canvas = $(".page-field");
    if (!bg || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var root = document.documentElement;
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var W = 0, H = 0, dpr = 1, gap = 28, dots = [], ripples = [];
    var px = 0, py = 0, sx = 0, sy = 0, power = 0, want = 0, touchTimer = 0; // pointer: target, eased, strength
    var tx = 0, ty = 0, bx = 0, by = 0, lastBx = "", lastBy = ""; // blob drift: target and eased, -1 … 1
    var start = performance.now(), raf = 0, built = false, tick = 0, moved = -1e9, last = 0; // moved: when the pointer last moved
    var R = 190; // how far the pointer reaches
    // the dots being pushed light up in the accent color, in a few shades: one fill per shade is
    // much quicker than one fill per dot
    var SHADES = 8, hot = [], hotFill = [];
    for (var b = 0; b < SHADES; b++) {
      hot.push([]);
      hotFill.push("rgba(205, 244, 100, " + Math.min(0.95, 0.25 + (b + 0.5) / SHADES * 0.75).toFixed(3) + ")");
    }
    // the soft lime spotlight under the mouse, painted once and reused every frame
    var glow = document.createElement("canvas"), GLOW = 380;
    function paintGlow() {
      var s = Math.ceil(GLOW * 2 * dpr);
      glow.width = glow.height = s;
      var g = glow.getContext("2d"), grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      grad.addColorStop(0, "rgba(205, 244, 100, .11)");
      grad.addColorStop(.5, "rgba(205, 244, 100, .04)");
      grad.addColorStop(1, "rgba(205, 244, 100, 0)");
      g.fillStyle = grad; g.fillRect(0, 0, s, s);
    }
    // eases toward a target at the same speed whatever the screen's frame rate (rate = share per 1/60 s)
    function ease(rate, dt) { return 1 - Math.pow(1 - rate, dt / 16.667); }

    function now() { return performance.now() - start; }
    // a project popup is open (it covers the page) or the tab is in the background
    function paused() { return document.hidden || root.classList.contains("no-scroll"); }

    function build() {
      var w = canvas.clientWidth, ht = canvas.clientHeight;
      if (!w || !ht || (built && w === W && ht === H)) return;
      W = w; H = ht; built = true;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      paintGlow();
      gap = W < 760 ? 24 : 28;
      // rows start from the top, so a change in height never shifts the dots already there
      var cols = Math.floor(W / gap) + 1, rows = Math.ceil(H / gap) + 1;
      var ox = (W - (cols - 1) * gap) / 2, oy = gap / 2;
      // the opening wave starts from the middle of the headline
      var o = openingPoint(), cx = o.x, cy = o.y;
      dots = [];
      for (var j = 0; j < rows; j++) {
        for (var i = 0; i < cols; i++) {
          var x = ox + i * gap, y = oy + j * gap;
          dots.push({ x: x, y: y, dx: 0, dy: 0, vx: 0, vy: 0, e: 0, d0: Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) });
        }
      }
      // (while the opening animation covers the page, the wave waits for the curtain to lift: see page:reveal)
      if (!ripples.length && now() < 1500 && !root.classList.contains("intro-on")) ripples.push({ x: cx, y: cy, t: 300, life: 2600, amp: 16 });
      if (noMotion) draw(1e9); else wake();
    }
    function openingPoint() {
      var hl = $("#headline"), pt = { x: W * 0.5, y: H * 0.4 };
      if (hl) { var hb = hl.getBoundingClientRect(); pt.x = hb.left + hb.width / 2; pt.y = hb.top + hb.height / 2; }
      return pt;
    }

    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      // a soft warm glow under the mouse
      if (power > 0.01) {
        ctx.globalAlpha = power;
        ctx.drawImage(glow, sx - GLOW, sy - GLOW, GLOW * 2, GLOW * 2);
        ctx.globalAlpha = 1;
      }
      ripples = ripples.filter(function (rp) { return t - rp.t < rp.life; });
      var R2 = R * R;
      ctx.fillStyle = "rgba(255, 255, 255, .11)";
      ctx.beginPath();
      for (var k = 0; k < dots.length; k++) {
        var d = dots[k];
        var appear = noMotion ? 1 : Math.min(1, Math.max(0, (t - 150 - d.d0 * 0.75) / 600));
        if (appear <= 0) continue;
        var gx = 0, gy = 0, e = 0, ddx, ddy, dist, f;
        // pushed aside by the mouse
        if (power > 0.01) {
          ddx = d.x - sx; ddy = d.y - sy;
          var d2 = ddx * ddx + ddy * ddy;
          if (d2 < R2) {
            dist = Math.sqrt(d2) || 1; f = 1 - dist / R; f = f * f * power;
            gx += ddx / dist * f * 32; gy += ddy / dist * f * 32; e = f;
          }
        }
        // pushed outward by passing ripples
        for (var q = 0; q < ripples.length; q++) {
          var rp = ripples[q], age = t - rp.t;
          if (age < 0) continue;
          ddx = d.x - rp.x; ddy = d.y - rp.y; dist = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
          var off = Math.abs(dist - age * 0.75);
          if (off < 90) {
            f = (1 - off / 90) * (1 - age / rp.life);
            gx += ddx / dist * f * rp.amp; gy += ddy / dist * f * rp.amp; e = Math.max(e, f * 0.9);
          }
        }
        // springs back into place (quick, so the dots keep up with the mouse)
        d.vx = (d.vx + (gx - d.dx) * 0.28) * 0.6; d.vy = (d.vy + (gy - d.dy) * 0.28) * 0.6;
        d.dx += d.vx; d.dy += d.vy;
        d.e += (e - d.e) * 0.3;
        var wave = noMotion ? 0 : Math.sin(d.x * 0.011 + d.y * 0.007 - t * 0.0014);
        var rad = (1.15 + wave * 0.35) * appear + d.e * 2;
        var x = d.x + d.dx, y = d.y + d.dy;
        if (d.e > 0.04) { hot[Math.min(SHADES - 1, (d.e * SHADES) | 0)].push(x, y, rad); continue; }
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, 6.2832);
      }
      ctx.fill();
      for (var s = 0; s < SHADES; s++) {
        var L = hot[s];
        if (!L.length) continue;
        ctx.fillStyle = hotFill[s];
        ctx.beginPath();
        for (var m = 0; m < L.length; m += 3) { ctx.moveTo(L[m] + L[m + 2], L[m + 1]); ctx.arc(L[m], L[m + 1], L[m + 2], 0, 6.2832); }
        ctx.fill();
        L.length = 0;
      }
    }

    function frame(ts) {
      raf = 0;
      if (paused()) { last = 0; return; } // wake() starts it again when the popup closes or the tab comes back
      var dt = last ? Math.min(ts - last, 100) : 16.667;
      last = ts;
      // the glow follows the mouse closely; the blobs drift after it slowly, on purpose
      var follow = ease(0.5, dt);
      sx += (px - sx) * follow; sy += (py - sy) * follow;
      power += (want - power) * ease(0.1, dt);
      var drift = ease(0.05, dt);
      bx += (tx - bx) * drift; by += (ty - by) * drift;
      var bxs = bx.toFixed(3), bys = by.toFixed(3);
      if (bxs !== lastBx || bys !== lastBy) { // only touch the styles when the blobs actually move
        bg.style.setProperty("--px", lastBx = bxs);
        bg.style.setProperty("--py", lastBy = bys);
      }
      var t = now();
      // full speed while something is moving; just the slow breathing looks the same at half the frames
      var busy = t - moved < 1500 || Math.abs(want - power) > 0.01 || ripples.length > 0 || t < 4000 ||
        bxs !== (+tx).toFixed(3) || bys !== (+ty).toFixed(3);
      if (busy || (tick++ & 1)) draw(t);
      wake();
    }
    function wake() {
      if (!raf && !paused() && !noMotion) raf = requestAnimationFrame(frame);
    }

    function ripple(x, y, amp, life) {
      ripples.push({ x: x, y: y, t: now(), life: life || 2000, amp: amp });
      if (ripples.length > 6) ripples.shift();
    }

    if (!noMotion) {
      window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        if (power < 0.02) { sx = e.clientX; sy = e.clientY; } // appear where the mouse is, not glide in from afar
        px = e.clientX; py = e.clientY; want = 1; moved = now();
        tx = px / W * 2 - 1; ty = py / H * 2 - 1;
      }, { passive: true });
      // the mouse left the window
      root.addEventListener("mouseleave", function () { want = 0; tx = ty = 0; });
      window.addEventListener("blur", function () { want = 0; tx = ty = 0; });
      window.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" || e.pointerType === "pen") ripple(e.clientX, e.clientY, 26);
      }, { passive: true });
      // on touch screens a tap (not a scroll) sends a ripple and lights up the dots under the finger
      // for a moment; a scroll cancels the touch, so no pointerup arrives
      window.addEventListener("pointerup", function (e) {
        if (e.pointerType !== "touch") return;
        ripple(e.clientX, e.clientY, 26);
        sx = px = e.clientX; sy = py = e.clientY; want = 1; moved = now();
        clearTimeout(touchTimer);
        touchTimer = setTimeout(function () { want = 0; }, 650);
      }, { passive: true });
      // the buttons lean slightly toward the mouse
      if (fine) {
        $all(".hero-actions .btn").forEach(function (b) {
          b.addEventListener("pointermove", function (e) {
            var r = b.getBoundingClientRect();
            var mx = (e.clientX - r.left) / r.width - 0.5, my = (e.clientY - r.top) / r.height - 0.5;
            b.style.translate = (mx * 12).toFixed(1) + "px " + (my * 10).toFixed(1) + "px";
          });
          b.addEventListener("pointerleave", function () { b.style.translate = ""; });
        });
      }
      // other parts of the page can send a wave across the background (the contact form does)
      document.addEventListener("page:ripple", function (e) {
        var d = e.detail || {};
        if (typeof d.x !== "number" || typeof d.y !== "number") return;
        ripple(d.x, d.y, d.amp || 20, d.life);
        wake();
      });
      // the curtain of the opening animation has started to lift: the dots fan out from the headline
      // and the opening wave rolls across them
      document.addEventListener("page:reveal", function () {
        var o = openingPoint();
        dots.forEach(function (d) { d.d0 = Math.sqrt((d.x - o.x) * (d.x - o.x) + (d.y - o.y) * (d.y - o.y)); });
        start = performance.now();
        ripples = [{ x: o.x, y: o.y, t: 250, life: 2600, amp: 18 }];
        wake();
      });
      document.addEventListener("visibilitychange", wake);
      // the project popup adds "no-scroll" to the page while it's open
      if ("MutationObserver" in window) new MutationObserver(wake).observe(root, { attributes: true, attributeFilter: ["class"] });
    }

    build();
    if ("ResizeObserver" in window) new ResizeObserver(function () { build(); }).observe(canvas);
    else window.addEventListener("resize", build);
  })();
})();
