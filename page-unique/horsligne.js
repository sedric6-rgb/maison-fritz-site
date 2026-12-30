(() => {
  const b = document.createElement("p");
  b.setAttribute("role", "status"); b.hidden = true;
  b.style.cssText = "position:sticky;top:73px;z-index:22;max-width:none;margin:0;padding:10px 20px;background:var(--jaune);color:var(--encre);font-weight:600;line-height:1.35";
  b.textContent = "Vous êtes hors ligne. Le site reste consultable, et vous pouvez nous appeler.";
  document.querySelector("main").before(b);
  const maj = () => { b.hidden = navigator.onLine; };
  addEventListener("online", maj); addEventListener("offline", maj); maj();
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;
  addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("sw.js");
      const r = await navigator.serviceWorker.ready;
      if (!navigator.connection?.saveData) setTimeout(() => r.active.postMessage("photos"), 3000);
    } catch { /* le site fonctionne normalement sans copie locale */ }
  });
})();
