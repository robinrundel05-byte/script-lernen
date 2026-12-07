/* START */
(function(){
"use strict";
const A = window.APP;
document.getElementById("backBtn").onclick = () => A.back();
document.querySelectorAll("#tabs button").forEach(b => b.onclick = () => { A.stack = []; A.nav(b.dataset.go, {}, true); });
document.getElementById("themeBtn").onclick = () => { const order = ["auto","light","dark"]; const i = order.indexOf(A.S.settings.theme || "auto"); A.S.settings.theme = order[(i+1)%3]; A.save(); A.applyTheme(); };
A.applyTheme();
A.current = { name: "home", params: {} };
A.render();
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(()=>{}); });
}
})();
