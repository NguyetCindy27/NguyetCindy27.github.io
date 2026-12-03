// Language switch (EN / VI). ?lang=vi or ?lang=en in the URL wins; otherwise the last choice is remembered.
(function () {
  var html = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");
  var cvLinks = document.querySelectorAll("[data-href-en]");

  function apply(lang, updateUrl) {
    lang = lang === "vi" ? "vi" : "en";
    html.setAttribute("data-lang", lang);
    html.lang = lang;
    var t = document.body.getAttribute("data-title-" + lang);
    if (t) document.title = t;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang)); });
    cvLinks.forEach(function (a) { a.href = a.getAttribute("data-href-" + lang) || a.getAttribute("data-href-en"); });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    if (updateUrl) {
      var u = new URL(window.location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u);
    }
  }

  var q = new URLSearchParams(window.location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  apply(q || saved || "en", false);
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-set-lang"), true); });
  });
})();
