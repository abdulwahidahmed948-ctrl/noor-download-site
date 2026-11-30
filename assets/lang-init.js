(function () {
  "use strict";
  try {
    var saved = localStorage.getItem("noorSiteLang");
    if (saved !== "ar" && saved !== "en") return;
    var path = location.pathname;
    var isAr = /(^|\/)ar(\/|$)/.test(path);
    var isHome = /\/$/.test(path) || /\/index\.html$/.test(path);
    if (!isHome) return;
    if (saved === "ar" && !isAr) {
      location.replace(path.replace(/index\.html$/, "") + "ar/");
    } else if (saved === "en" && isAr) {
      location.replace(path.replace(/ar\/index\.html$/, "").replace(/ar\/$/, ""));
    }
  } catch (e) {}
})();
