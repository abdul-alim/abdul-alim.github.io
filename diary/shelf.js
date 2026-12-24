/* The Family Field Books — tiny shelf helper. Nothing here is required to read the books. */
(function () {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function () {
      /* If an older worker for the wider site is still active, ask every
         registration for an update so its scope guard is in place too. */
      return navigator.serviceWorker.getRegistrations();
    }).then(function (regs) {
      regs.forEach(function (reg) { try { reg.update(); } catch (e) {} });
    }).catch(function () {});
  });
})();
