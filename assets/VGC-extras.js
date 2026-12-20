/* Small additions that sit outside the main site bundle (VGC-index.js):
   - the quilted pattern overlay (Home.json > quiltPattern), below;
   - the About words' card and the shared look of the dark green cards (Home.json > about, darkCards);
   - the empty-cart circle and its arched card (Cart.json > emptyCart), and the cart heading's card (Cart.json > cartHeading).

   Quilted pattern overlay with gold buttons (SiteEdit/Home.json > quiltPattern).
   Reads the settings, draws one repeat of the quilt as an SVG picture, and hands it to the stylesheet
   (VGC-index.css, block "Quilted pattern overlay") through CSS variables on <html>. Each area that is
   switched on gets a class on <html> (gf-quilt-picks, gf-quilt-about, ...). Screens 700px wide or less
   use the phone size and shade. If the file can't be read, the site simply shows no quilt.
   The home page bands are separate layers, so each one is shifted by its distance from the top of the page
   (--gf-quilt-y) to keep the diamonds lined up from one band to the next.
   Also: the About words' background card (Home.json about.textCardBackgroundColor / textCardOpacity). */
(function () {
  var DEFAULTS = {
    enabled: true,
    opacity: 0.6,
    size: "110px",
    cushionShade: 0.8,
    phoneOpacity: "default",
    phoneSize: "70px",
    phoneCushionShade: 0.6,
    lineColor: "#c9a23a",
    lineOpacity: 1,
    buttonColor: "#d4a937",
    buttonHighlightColor: "#fff1b8",
    buttonShadowColor: "#6e500d",
    buttonOpacity: "default",
    areas: {
      picks: true,
      collection: false,
      about: true,
      contact: true,
      categoryPages: true,
      legalPages: true,
      cartPages: true,
      notFound: true
    }
  };
  var AREA_CLASS = {
    picks: "gf-quilt-picks",
    collection: "gf-quilt-collection",
    about: "gf-quilt-about",
    contact: "gf-quilt-contact",
    categoryPages: "gf-quilt-cat",
    legalPages: "gf-quilt-legal",
    cartPages: "gf-quilt-cart",
    notFound: "gf-quilt-nf"
  };

  function isDefault(v) { return v === undefined || v === null || v === "" || v === "default"; }
  function num(v, d, lo, hi) {
    var n = typeof v === "number" ? v : parseFloat(v);
    if (isDefault(v) || !isFinite(n)) n = d;
    return Math.min(hi, Math.max(lo, n));
  }
  function px(v, d) {
    var n = parseFloat(v);
    if (isDefault(v) || !isFinite(n)) n = parseFloat(d);
    return Math.min(400, Math.max(24, n));
  }
  function colour(v, d) {
    return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v.trim()) ? v.trim() : d;
  }
  function r2(n) { return Math.round(n * 100) / 100; }

  /* One repeat of the quilt: a cushion centred on each edge of the tile, piping on the two diagonals,
     a gold button at each corner and in the middle. Tiles meet seamlessly. */
  function tile(o) {
    var W = o.size, H = Math.round(o.size * 1.15), cx = W / 2, cy = H / 2;
    var r = r2(W * 0.095), sw = r2(Math.max(1.5, W * 0.022)), s = o.shade;
    var pts = [[0, 0], [W, 0], [0, H], [W, H], [cx, cy]];
    var puffs = [[cx, 0], [0, cy], [W, cy], [cx, H]].map(function (p) {
      var x = p[0], y = p[1];
      return '<path d="M' + x + " " + (y - cy) + "L" + (x + cx) + " " + y + "L" + x + " " + (y + cy) + "L" + (x - cx) + " " + y + 'Z" fill="url(#p)"/>';
    }).join("");
    var lines = "M0 0L" + W + " " + H + "M" + W + " 0L0 " + H;
    var holes = pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#000"/>'; }).join("");
    var buttons = pts.map(function (p) {
      var x = p[0], y = p[1];
      return '<circle cx="' + r2(x + r * 0.25) + '" cy="' + r2(y + r * 0.35) + '" r="' + r2(r * 1.15) + '" fill="#000" opacity="' + r2(0.45 * s + 0.15) + '" filter="url(#b)"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#g)"/>' +
        '<ellipse cx="' + r2(x - r * 0.3) + '" cy="' + r2(y - r * 0.35) + '" rx="' + r2(r * 0.38) + '" ry="' + r2(r * 0.22) + '" fill="#fff" opacity=".55"/>' +
        '<path d="M' + r2(x - r * 0.5) + " " + r2(y + r * 0.05) + "q" + r2(r * 0.5) + " " + r2(r * 0.35) + " " + r + ' 0" stroke="' + o.buttonShadowColor + '" stroke-width="' + r2(r * 0.12) + '" fill="none" opacity=".6"/>';
    }).join("");
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '"><defs>' +
      '<radialGradient id="p" cx=".45" cy=".42" r=".62"><stop offset="0" stop-color="#fff" stop-opacity="' + r2(0.22 * s) + '"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="' + r2(0.6 * s) + '"/></radialGradient>' +
      '<radialGradient id="g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + o.buttonHighlightColor + '"/><stop offset=".45" stop-color="' + o.buttonColor + '"/><stop offset="1" stop-color="' + o.buttonShadowColor + '"/></radialGradient>' +
      '<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + r2(r * 0.25) + '"/></filter>' +
      '<filter id="s" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + r2(sw * 1.2) + '"/></filter>' +
      '<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + holes + "</mask></defs>" +
      '<g opacity="' + o.opacity + '">' + puffs +
      '<path d="' + lines + '" stroke="#000" stroke-opacity="' + r2(0.55 * s) + '" stroke-width="' + r2(sw * 3) + '" filter="url(#s)"/></g>' +
      '<g opacity="' + r2(o.opacity * o.lineOpacity) + '" mask="url(#m)"><path d="' + lines + '" stroke="' + o.lineColor + '" stroke-width="' + sw + '"/>' +
      '<path d="' + lines + '" stroke="' + o.buttonHighlightColor + '" stroke-opacity=".5" stroke-width="' + r2(sw * 0.35) + '" transform="translate(-' + r2(sw * 0.25) + " -" + r2(sw * 0.25) + ')"/></g>' +
      '<g opacity="' + o.buttonOpacity + '">' + buttons + "</g></svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  function apply(home) {
    var q = (home && home.quiltPattern) || {};
    var root = document.documentElement;
    if (q.enabled === false) return;
    var areas = q.areas || {};
    var colours = {
      lineColor: colour(q.lineColor, DEFAULTS.lineColor),
      buttonColor: colour(q.buttonColor, DEFAULTS.buttonColor),
      buttonHighlightColor: colour(q.buttonHighlightColor, DEFAULTS.buttonHighlightColor),
      buttonShadowColor: colour(q.buttonShadowColor, DEFAULTS.buttonShadowColor),
      lineOpacity: num(q.lineOpacity, DEFAULTS.lineOpacity, 0, 1)
    };
    function look(opacity, size, shade) {
      var o = Object.assign({}, colours, { opacity: opacity, size: size, shade: shade });
      o.buttonOpacity = num(q.buttonOpacity, opacity, 0, 1);
      return o;
    }
    var opacity = num(q.opacity, DEFAULTS.opacity, 0, 1);
    var wide = look(opacity, px(q.size, DEFAULTS.size), num(q.cushionShade, DEFAULTS.cushionShade, 0, 1));
    var phone = look(num(q.phoneOpacity, opacity, 0, 1), px(q.phoneSize, DEFAULTS.phoneSize), num(q.phoneCushionShade, DEFAULTS.phoneCushionShade, 0, 1));
    root.style.setProperty("--gf-quilt-wide", tile(wide));
    root.style.setProperty("--gf-quilt-wide-size", wide.size + "px");
    root.style.setProperty("--gf-quilt-phone", tile(phone));
    root.style.setProperty("--gf-quilt-phone-size", phone.size + "px");
    Object.keys(AREA_CLASS).forEach(function (k) {
      var on = typeof areas[k] === "boolean" ? areas[k] : DEFAULTS.areas[k];
      root.classList.toggle(AREA_CLASS[k], on);
    });
  }

  function hexRgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }
  function applyAboutCard(home) {
    var a = (home && home.about) || {}, root = document.documentElement;
    var contact = (home && home.contact) || {};
    var c = colour(a.textCardBackgroundColor, colour(contact.panelBackgroundColor, "#3f4d46"));
    var op = num(a.textCardOpacity, 1, 0, 1);
    root.style.setProperty("--gf-about-card", hexRgba(c, op));
    root.classList.toggle("gf-about-card", op > 0);
  }

  var BANDS = ["picks", "collection", "about", "contact"], pending = false;
  function alignBands() {
    pending = false;
    BANDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var y = Math.round(el.getBoundingClientRect().top + window.scrollY);
      var v = -y + "px";
      if (el.style.getPropertyValue("--gf-quilt-y") !== v) el.style.setProperty("--gf-quilt-y", v);
    });
  }
  function queueAlign() {
    if (!pending) { pending = true; requestAnimationFrame(alignBands); }
  }
  function startAligning() {
    if (window.ResizeObserver) new ResizeObserver(queueAlign).observe(document.body);
    if (window.MutationObserver) new MutationObserver(queueAlign).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", queueAlign);
    window.addEventListener("load", queueAlign);
    queueAlign();
  }
  if (document.body) startAligning(); else document.addEventListener("DOMContentLoaded", startAligning);

  function cssLength(v, d) {
    return typeof v === "string" && /^\d+(\.\d+)?(px|rem|em)$/.test(v.trim()) ? v.trim() : d;
  }
  /* Dark green cards (About words, Contact panel, cart heading, empty-cart card): rounded corners and a drop shadow. */
  function applyDarkCards(home) {
    var d = (home && home.darkCards) || {}, root = document.documentElement;
    root.style.setProperty("--gf-dcard-radius", cssLength(d.cornerRadius, "14px"));
    root.style.setProperty("--gf-dcard-shadow", num(d.shadowOpacity, 0.45, 0, 1));
  }
  /* Empty cart: the words in the circle, the circle's inside colour, and the arched card behind it all. */
  function applyEmptyCart(home, cart) {
    var e = (cart && cart.emptyCart) || {}, root = document.documentElement;
    var contact = (home && home.contact) || {};
    var text = typeof e.markText === "string" ? e.markText.slice(0, 4) : "VG";
    root.style.setProperty("--gf-empty-mark-text", JSON.stringify(text));
    var mb = colour(e.markBackgroundColor, "#fff8f4");
    root.style.setProperty("--gf-empty-mark-bg", hexRgba(mb, num(e.markBackgroundOpacity, 1, 0, 1)));
    var cc = colour(e.cardBackgroundColor, colour(contact.panelBackgroundColor, "#3f4d46"));
    var co = num(e.cardOpacity, 1, 0, 1);
    root.style.setProperty("--gf-empty-card", hexRgba(cc, co));
    root.classList.toggle("gf-empty-card", co > 0);
    var h = (cart && cart.cartHeading) || {};
    var hc = colour(h.cardBackgroundColor, colour(contact.panelBackgroundColor, "#3f4d46"));
    var ho = num(h.cardOpacity, 1, 0, 1);
    root.style.setProperty("--gf-cart-heading-card", hexRgba(hc, ho));
    root.classList.toggle("gf-cart-heading-card", ho > 0);
  }

  var homeP = fetch("/SiteEdit/Home.json", { cache: "no-store" }).then(function (r) { return r.json(); });
  var cartP = fetch("/SiteEdit/Cart.json", { cache: "no-store" }).then(function (r) { return r.json(); });
  homeP.then(function (home) { applyAboutCard(home); applyDarkCards(home); apply(home); }).catch(function () {});
  Promise.all([homeP.catch(function () { return {}; }), cartP])
    .then(function (both) { applyEmptyCart(both[0], both[1]); })
    .catch(function () {});
})();
