/* The Family Field Books — tiny shelf helper. Nothing here is required to read the books. */
(function () {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function () {
      /* A visitor who lands here before ever touching the root still needs
         the root doorway worker installed for `/`. Register it as well, then
         ask every registration for an update so both scope guards are current. */
      navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(function () {});
      return navigator.serviceWorker.getRegistrations();
    }).then(function (regs) {
      regs.forEach(function (reg) { try { reg.update(); } catch (e) {} });
    }).catch(function () {});
  });
})();
