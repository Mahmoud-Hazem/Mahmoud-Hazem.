/* The code that builds the pages from content.js. Normally you do not need to edit this file. */
(function () {
  var S = SITE, F = S.features, app = document.getElementById("app");
  var q = function (s, r) { return (r || document).querySelector(s); };
  var qa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var img = function (n, a, c) { return '<img src="images/' + n + '" alt="' + a + '" loading="lazy" decoding="async"' + (c ? ' class="' + c + '"' : "") + ">"; };
  var photos = function (list) { return '<div class="imgs">' + list.map(function (p) { return img(p[0], p[1]); }).join("") + "</div>"; };

  function socials() {
    var l = S.socials.filter(function (s) { return s.url; });
    return l.length ? '<ul class="socials">' + l.map(function (s) { return '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.label + " ↗</a></li>"; }).join("") + "</ul>" : "";
  }
  // Turns an ordinary share link into an embedded player.
  function embed(url, title) {
    var m, src, kind, site;
    if ((m = url.match(/tiktok\.com\/.*\/video\/(\d+)/))) { src = "https://www.tiktok.com/embed/v2/" + m[1]; kind = "tall"; site = "TikTok"; }
    else if ((m = url.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/))) { src = "https://www.instagram.com/reel/" + m[1] + "/embed"; kind = "tall"; site = "Instagram"; }
    else if ((m = url.match(/youtu\.be\/([\w-]+)/)) || (m = url.match(/[?&]v=([\w-]+)/))) { src = "https://www.youtube-nocookie.com/embed/" + m[1]; kind = "wide"; site = "YouTube"; }
    else return "";
    return '<figure class="embed ' + kind + '"><iframe src="' + src + '" title="' + title + '" loading="lazy" allowfullscreen allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><figcaption><a href="' + url.replace(/\?.*$/, "") + '" target="_blank" rel="noopener noreferrer">Open on ' + site + " ↗</a></figcaption></figure>";
  }
  var scroller = function (urls, t) { return '<div class="scroller">' + urls.map(function (u, i) { return embed(u, t + " " + (i + 1)); }).join("") + "</div>"; };

  var NAV = [["#/", "Home", true], ["#/about", "About", true], ["#/work", "Experience & Work", true], ["#/hobbies", "Hobbies & Beyond", F.hobbies], ["#/contact", "Contact", true]].filter(function (n) { return n[2]; });
  function header(page) {
    var cur = { home: "#/", about: "#/about", work: "#/work", hobbies: "#/hobbies", contact: "#/contact" }[page];
    return '<header class="nav"><a href="#/" class="logo" aria-label="' + S.name + ', home">' + S.initials + '</a><button class="burger" data-act="burger" aria-label="Menu" aria-expanded="false">☰</button><nav aria-label="Main">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === cur ? ' class="active"' : "") + ">" + n[1] + "</a>"; }).join("") + '<a href="#/contact" class="btn small">Get in touch</a></nav></header>';
  }
  function footer() {
    return '<footer class="foot"><div><strong class="serif">' + S.name + "</strong><p>" + S.location + "</p>" + socials() + '</div><nav aria-label="Footer">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("") + '</nav><p class="small">© ' + new Date().getFullYear() + " " + S.name + "</p></footer>";
  }
  var R = function (c, h) { return '<div class="reveal ' + (c || "") + '">' + h + "</div>"; };

  var pages = {
    home: function () {
      var H = S.home, prev = S.gallery.filter(function (g) { return g.home; });
      return '<section class="hero dark"><div class="bgfx" aria-hidden="true"></div><div class="hero-t"><p class="eyebrow">' + H.hello + "</p><h1>" + H.title + '</h1><p class="lead">' + H.sub +
        '</p><div class="row"><a href="#/work" class="btn">Explore my work</a><a href="#/contact" class="btn ghost">Get in touch</a></div></div><div class="hero-p">' + img(H.portrait, H.portraitAlt).replace('loading="lazy"', 'loading="eager"') + '</div><span class="scroll" aria-hidden="true">Scroll</span></section>' +
        '<section class="light split">' + R("pic", img(H.aboutPhoto, H.aboutPhotoAlt)) + R("txt", '<p class="eyebrow">A little about me</p><h2>' + H.aboutTitle + "</h2><p>" + H.aboutText + '</p><a href="#/about" class="more">More about me →</a>') + "</section>" +
        '<section class="dark band"><div class="wrap stats">' + H.stats.map(function (s) { return "<div><b>" + s[0] + "</b><span>" + s[1] + "</span></div>"; }).join("") + "</div></section>" +
        '<section class="mist"><div class="wrap"><p class="eyebrow">What I do</p><ul class="areas">' + H.areas.map(function (a, i) {
          return "<li>" + R("", '<a href="#/work/' + a[2] + '"><span class="num">0' + (i + 1) + "</span><h3>" + a[0] + "</h3><p>" + a[1] + '</p><span class="arr">→</span></a>') + "</li>"; }).join("") + "</ul></div></section>" +
        (F.hobbies ? '<section class="dark beyond"><div class="wrap"><p class="eyebrow">Beyond the professional</p><h2>' + H.beyondTitle + "</h2>" +
          (F.photography ? '<div class="strip">' + prev.map(function (g) { return img(g.src, g.caption); }).join("") + "</div>" : "") + '<a href="#/hobbies" class="btn">Explore</a></div></section>' : "") +
        '<section class="close"><div class="wrap"><h2 class="serif">' + H.closing + '</h2><p class="lead">' + H.closingSub + '</p><a href="#/contact" class="btn">Say hello</a></div></section>';
    },
    about: function () {
      var A = S.about;
      return '<section class="dark page-h"><div class="wrap"><p class="eyebrow">About</p><h1>' + A.title + "</h1></div></section>" +
        '<section class="light split">' + R("pic", img(A.photo, A.photoAlt)) + R("txt", "<h2>" + A.heading + "</h2>" + A.paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("")) + "</section>" +
        '<section class="mist"><div class="wrap"><p class="eyebrow">Along the way</p><ol class="story">' + A.story.map(function (s, i) {
          return '<li class="' + (i % 2 ? "flip" : "") + '">' + R("st", "<time>" + s.date + "</time><h3>" + s.title + "</h3><p>" + s.text + "</p>") + (s.photo ? R("sp", img(s.photo, s.alt)) : "") + "</li>"; }).join("") + "</ol></div></section>";
    },
    work: function () {
      var W = S.work;
      return '<section class="dark page-h"><div class="wrap"><p class="eyebrow">Experience & Work</p><h1>' + W.title + "</h1></div></section>" +
        '<section id="experience" class="light"><div class="wrap"><h2>Experience</h2>' + W.experience.map(function (e) {
          return R("job", '<div class="jm"><time>' + e.dates + "</time><h3>" + e.title + '</h3><p class="org">' + e.org + "</p></div><div><ul>" + e.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>" + (e.photo ? img(e.photo, e.alt, "jimg") : "") + "</div>"); }).join("") + "</div></section>" +
        '<section id="projects" class="mist"><div class="wrap"><h2>Projects</h2>' + W.projects.map(function (p, i) {
          return R("case " + (i % 2 ? "flip" : ""), photos(p.photos) + "<div><h3>" + p.title + '</h3><dl><div class="fld"><dt>What</dt><dd>' + p.what + '</dd></div><div class="fld"><dt>My part</dt><dd>' + p.part + "</dd></div></dl></div>"); }).join("") + "</div></section>" +
        '<section id="events" class="light"><div class="wrap"><h2>Events and roles</h2>' + W.events.map(function (e, i) {
          return R("ev " + (i % 2 ? "flip" : ""), "<div><h3>" + e.role + "</h3><p>" + e.where + "</p></div>" + photos(e.photos)); }).join("") + "</div></section>" +
        '<section class="dark"><div class="wrap two"><div><h2>Education</h2>' + W.education.map(function (e) { return '<div class="edu"><time>' + e.dates + "</time><h3>" + e.degree + '</h3><p class="org">' + e.school + ". " + e.note + "</p></div>"; }).join("") +
        '<p class="org">' + W.training + '</p><h2 class="sub">Research</h2>' + W.research.map(function (r) { return '<div class="edu"><h3>' + r.title + '</h3><p class="org">' + r.venue + "</p>" + (r.url ? '<a class="more" href="' + r.url + '" target="_blank" rel="noopener noreferrer">View ↗</a>' : "") + "</div>"; }).join("") +
        "</div><div><h2>Skills</h2>" + W.skills.map(function (s) { return '<div class="sk"><h3>' + s[0] + "</h3><p>" + s[1] + "</p></div>"; }).join("") + "</div></div></section>" +
        '<section id="content" class="light"><div class="wrap"><h2>Content</h2><div class="imgs sm">' + W.contentPhotos.map(function (p) { return img(p[0], p[1]); }).join("") + '</div><h3 class="sub">Presentations</h3><div class="scroller">' +
        W.presentations.map(function (p) { return embed(p[1], p[0]); }).join("") + "</div>" + W.reels.map(function (g) { return '<h3 class="sub">' + g[0] + "</h3>" + scroller(g[1], "Instagram reel"); }).join("") + "</div></section>";
    },
    hobbies: function () {
      var H = S.hobbies;
      return '<div class="hobbies"><section class="h-hero"><div class="wrap"><p class="big-o" aria-hidden="true">Beyond</p><p class="lead">' + H.line1 + "</p><h1>" + H.line2 + '</h1><button class="btn" data-act="explore">Let’s explore</button></div></section>' +
        (F.football ? '<section id="stadium" class="pitch"><div class="wrap"><p class="eyebrow">The stadium</p><h2>' + H.footballTitle + '</h2><p class="lead">' + H.footballText + "</p></div>" + scroller(H.football, "Football clip").replace("scroller", "scroller wide-pad") +
          (H.onCamera.length ? '<div class="wrap"><h3 class="sub">' + H.onCameraTitle + "</h3></div>" + scroller(H.onCamera, "Video").replace("scroller", "scroller wide-pad") : "") + "</section>" : "") +
        (F.photography ? '<section id="gallery" class="gal"><div class="wrap"><p class="eyebrow">The gallery</p><h2>' + H.photoTitle + '</h2><p class="lead">' + H.photoText + '</p><div id="feat"></div><div class="filters" role="group" aria-label="Photo categories">' +
          H.categories.map(function (c) { return '<button data-act="cat" data-v="' + c + '"' + (c === "All" ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + c + "</button>"; }).join("") + '</div><div class="masonry" id="mas"></div></div></section>' : "") +
        (F.interests ? '<section class="disc"><div class="wrap"><p class="eyebrow">The discovery zone</p><h2>' + H.interestsTitle + '</h2><div class="cards">' + H.interests.map(function (c, i) {
          return '<button class="icard" data-act="card" data-i="' + i + '" aria-expanded="false"><h3>' + c[0] + "</h3><p>" + c[1] + "</p><span>Tap to reveal</span></button>"; }).join("") + '</div><h3 class="sub">Badges to collect</h3><ul class="badges" id="badges"></ul></div></section>' : "") + "</div>";
    },
    contact: function () {
      var C = S.contact;
      return '<section class="dark page-h contact"><div class="wrap"><p class="eyebrow">Contact</p><h1>' + C.title + '</h1><p class="lead">' + C.sub + '</p><div class="cgrid"><div><a class="big" href="mailto:' + S.email + '">✉ ' + S.email + '</a><a class="big" href="tel:' + S.phone.replace(/\s/g, "") + '">☎ ' + S.phone + '</a><p class="org">' + S.location + "</p></div><div><h3>Elsewhere</h3>" + socials() + "</div></div></div></section>";
    },
    notfound: function () { return '<section class="dark page-h"><div class="wrap"><p class="eyebrow">404</p><h1>That page went off the pitch.</h1><p class="lead">The link may be old or mistyped.</p><a href="#/" class="btn">Back to the home page</a></div></section>'; },
  };
  var TITLES = { home: "Mahmoud Hazem", about: "About | Mahmoud Hazem", work: "Experience & Work | Mahmoud Hazem", hobbies: "Hobbies & Beyond | Mahmoud Hazem", contact: "Contact | Mahmoud Hazem" };

  // ---------- hobbies behaviour ----------
  var st = { cat: "All", flipped: {}, got: {}, items: [], idx: -1 };
  function earn(id) { if (!st.got[id]) { st.got[id] = true; drawBadges(); } }
  function drawBadges() { var b = q("#badges"); if (b) b.innerHTML = S.hobbies.badges.map(function (x) { var g = st.got[x[0]]; return '<li class="' + (g ? "got" : "") + '"><strong>' + (g ? x[1] : "???") + "</strong><span>" + (g ? "Collected" : x[2]) + "</span></li>"; }).join(""); }
  function drawGallery() {
    var mas = q("#mas"); if (!mas) return;
    var pool = S.gallery.filter(function (g) { return !g.home; }), feat = pool.filter(function (g) { return g.featured; })[0];
    var shown = pool.filter(function (g) { return g !== feat && (st.cat === "All" || g.cat === st.cat); });
    st.items = feat ? [feat].concat(shown) : shown;
    q("#feat").innerHTML = feat ? '<figure class="featured"><img src="images/' + feat.src + '" alt="' + feat.caption + '" data-act="photo" data-src="' + feat.src + '"><figcaption>' + feat.caption + "</figcaption></figure>" : "";
    mas.innerHTML = shown.map(function (g) { return '<button class="mi" data-act="photo" data-src="' + g.src + '" aria-label="Open photo: ' + g.caption + '"><img src="images/' + g.src + '" alt="' + g.caption + '" width="' + g.w + '" height="' + g.h + '" loading="lazy" decoding="async"><span>' + g.caption + "</span></button>"; }).join("");
  }
  function lightbox(i) {
    var old = q(".lb"); if (old) old.remove();
    if (i < 0) { st.idx = -1; document.body.style.overflow = ""; return; }
    st.idx = (i + st.items.length) % st.items.length; var it = st.items[st.idx], d = document.createElement("div");
    d.className = "lb"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Photo viewer");
    d.innerHTML = '<button class="lbx" data-act="lbclose" aria-label="Close">✕</button><button class="lbn l" data-act="lbprev" aria-label="Previous photo">‹</button><figure><img src="images/' + it.src + '" alt="' + it.caption + '"><figcaption>' + it.caption + " <span>" + (st.idx + 1) + " / " + st.items.length + '</span></figcaption></figure><button class="lbn r" data-act="lbnext" aria-label="Next photo">›</button>';
    document.body.appendChild(d); document.body.style.overflow = "hidden";
  }

  // ---------- router ----------
  function render() {
    var parts = location.hash.replace(/^#\/?/, "").split("/"), page = parts[0] || "home", anchor = parts[1];
    if (!pages[page] || page === "notfound" || (page === "hobbies" && !F.hobbies)) page = "notfound";
    document.title = TITLES[page] || "Page not found | Mahmoud Hazem";
    lightbox(-1); st.cat = "All"; st.flipped = {};
    app.innerHTML = '<a class="skip" href="#/' + (page === "home" ? "" : page) + '" data-act="skip">Skip to content</a>' + header(page) + '<main id="main" tabindex="-1">' + pages[page]() + "</main>" + footer();
    drawGallery(); drawBadges();
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
      qa(".reveal").forEach(function (el) { io.observe(el); });
    } else qa(".reveal").forEach(function (el) { el.classList.add("in"); });
    var t = anchor && document.getElementById(anchor);
    t ? t.scrollIntoView({ behavior: "smooth" }) : window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);

  // ---------- clicks and keys ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]"); if (!el) return; var a = el.dataset.act;
    if (a === "burger") { var n = q(".nav nav"); var o = n.classList.toggle("open"); el.setAttribute("aria-expanded", o); }
    else if (a === "skip") { e.preventDefault(); q("#main").focus(); }
    else if (a === "explore") { earn("explorer"); var t = q("#stadium") || q("#gallery"); if (t) t.scrollIntoView({ behavior: "smooth" }); }
    else if (a === "cat") { st.cat = el.dataset.v; qa(".filters button").forEach(function (b) { var on = b === el; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); drawGallery(); }
    else if (a === "photo") { earn("photographer"); lightbox(st.items.map(function (g) { return g.src; }).indexOf(el.dataset.src)); }
    else if (a === "card") {
      var i = el.dataset.i, c = S.hobbies.interests[i], on = !st.flipped[i]; st.flipped[i] = on;
      el.classList.toggle("on", on); el.setAttribute("aria-expanded", on); el.querySelector("p").textContent = on ? c[2] : c[1]; el.querySelector("span").textContent = on ? "Close" : "Tap to reveal";
      if (Object.keys(st.flipped).filter(function (k) { return st.flipped[k]; }).length >= 3) earn("curious");
    }
    else if (a === "lbclose") lightbox(-1); else if (a === "lbprev") lightbox(st.idx - 1); else if (a === "lbnext") lightbox(st.idx + 1);
  });
  document.addEventListener("click", function (e) { if (e.target.classList && e.target.classList.contains("lb")) lightbox(-1); if (e.target.closest && e.target.closest(".nav nav a")) { var n = q(".nav nav"); if (n) n.classList.remove("open"); } });
  var buf = "";
  document.addEventListener("keydown", function (e) {
    if (st.idx >= 0) { if (e.key === "Escape") lightbox(-1); if (e.key === "ArrowRight") lightbox(st.idx + 1); if (e.key === "ArrowLeft") lightbox(st.idx - 1); }
    if (q(".hobbies") && e.key.length === 1) { buf = (buf + e.key).slice(-4).toLowerCase(); if (buf === "goal") { var g = document.createElement("div"); g.className = "goal"; g.setAttribute("role", "status"); g.textContent = "GOAL! ⚽"; document.body.appendChild(g); earn("goal"); setTimeout(function () { g.remove(); }, 2400); } }
  });
  render();
})();
