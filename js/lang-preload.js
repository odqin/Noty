(function () {
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    var raw = (q || localStorage.getItem("notySiteLang") || "en").toLowerCase();
    var code = raw.indexOf("ar") === 0 ? "ar"
      : raw.indexOf("es") === 0 ? "es"
      : raw.indexOf("id") === 0 || raw.indexOf("in") === 0 ? "id"
      : raw.indexOf("fr") === 0 ? "fr"
      : raw.indexOf("pt") === 0 ? "pt"
      : "en";
    document.documentElement.lang = code;
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  } catch (_) {}
})();
