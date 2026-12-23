(function () {
  if (window.__LINK_404_GUARD_V2__) return;
  window.__LINK_404_GUARD_V2__ = true;
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = (a.getAttribute("href") || "").trim();
    if (!href || href === "#" || /undefined|null/i.test(href)) {
      e.preventDefault();
      var txt = (a.textContent || "").toLowerCase();
      var dest = txt.indexOf("csf") !== -1 ? "https://www.nist.gov/" : "https://nca.gov.sa/";
      window.open(dest, "_blank", "noopener,noreferrer");
    }
  }, true);
})();
