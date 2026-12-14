/* Shared navigation for all pages of the block "Demokracie a právní stát".
   Each page has <nav class="site" data-current="..."></nav> followed by <script src="nav.js"></script>. */
(function () {
  var SIM = "https://matejkus-edu.github.io/demokracie-cr/";
  var PAGES = [
    { id: "home", href: "./", label: "Přehled", icon: true },
    { id: "4.1", href: "stat.html", label: "Stát a jeho funkce" },
    { id: "4.2", href: "pravni-stat.html", label: "Právní stát" },
    { id: "4.3", href: "formy-vlady.html", label: "Formy vlády" },
    { id: "4.4", href: SIM + "#mapa", label: "Politický systém ČR", ext: true },
    { id: "4.5", href: "strany-a-ideologie.html", label: "Strany a ideologie" },
    { id: "4.6", href: SIM + "#volby", label: "Volby", ext: true },
    { id: "4.7", href: SIM + "#vlada", label: "Vznik vlády, vládní koalice vs. opozice", ext: true },
    { id: "4.8", href: SIM + "#zakon", label: "Legislativní proces", ext: true }
  ];
  window.SITE_PAGES = PAGES;
  window.SITE_SIM = SIM;

  var css =
    "nav.site{border-bottom:1.5px solid var(--soft);background:var(--surface)}" +
    "nav.site .wrap{display:flex;flex-wrap:wrap;gap:2px;padding-top:10px;padding-bottom:10px}" +
    "nav.site a{position:relative;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;color:var(--muted);text-decoration:none;font-weight:600;font-size:14.5px;padding:7px 9px;border-radius:9px}" +
    "nav.site a:hover{color:var(--ink);background:var(--paper)}" +
    "nav.site a[aria-current=page]{color:var(--paper);background:var(--ink)}" +
    "nav.site a .num{font-weight:400;opacity:.75}" +
    "nav.site a svg{width:11px;height:11px;opacity:.7;flex:none}" +
    "nav.site a svg.home{width:17px;height:17px;opacity:1}" +
    "nav.site .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    "@media (max-width:820px){nav.site .wrap{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}nav.site .wrap::-webkit-scrollbar{display:none}}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var HOME = '<svg class="home" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9.5L10 3l7 6.5V17h-5v-5H8v5H3z" fill="currentColor"/></svg>';
  var EXT = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v6M10 2L3 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var navs = document.querySelectorAll("nav.site[data-current]");
  for (var i = 0; i < navs.length; i++) {
    var nav = navs[i], cur = nav.getAttribute("data-current"), html = "";
    nav.setAttribute("aria-label", "Stránky");
    for (var j = 0; j < PAGES.length; j++) {
      var p = PAGES[j];
      html += '<a href="' + p.href + '"' + (p.id === cur ? ' aria-current="page"' : "") +
        (p.ext ? ' title="Otevře simulaci Demokracie ČR"' : p.icon ? ' title="' + p.label + '"' : "") + ">" +
        (p.icon ? HOME + '<span class="sr">' + p.label + "</span>" : '<span class="num">' + p.id + "</span>" + p.label) +
        (p.ext ? EXT + '<span class="sr">(simulace Demokracie ČR)</span>' : "") + "</a>";
    }
    nav.innerHTML = '<div class="wrap">' + html + "</div>";
    var active = nav.querySelector("[aria-current]");
    if (active && active.scrollIntoView && window.matchMedia("(max-width:820px)").matches) {
      var w = nav.firstChild; w.scrollLeft = active.offsetLeft - 16;
    }
  }
})();
