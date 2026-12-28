/* Si una caché antigua aún no tiene el diccionario, mantener la radio en español. */
window.LRI18n ||= {
  t(key, values = {}) { return String(key ?? "").replace(/\{(\w+)\}/g, (m,k) => {
    if (!Object.prototype.hasOwnProperty.call(values || {}, k)) return m;
    const v = values[k]; return String(typeof v === "function" ? v() : v ?? "");
  }); },
  text(node,key,values) { node.textContent = this.t(key,values); },
  attr(node,name,key,values) { node.setAttribute(name,this.t(key,values)); },
  rawText(node,value) { node.textContent = value; },
  clearText() {}, scanStatic() {}, locale:()=>"es-AR",
  languages:{es:{name:"Español",flag:"🇦🇷",locale:"es-AR"}}, language:"es", setLanguage:()=>false
};
// La Roca Online — consulta pública de mantenimiento (solo lectura).
// JSONP evita los bloqueos CORS habituales de Google Apps Script.
(() => {
  "use strict";
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbx0-d8po6vpmYUR62a36cSUv1dWK_cEFmFVp6CwUE6h3yPJcEVzoB_HOIGk-P7rOd6tlw/exec";
  const INTERVAL_MS = 15000;
  const TIMEOUT_MS = 10000;
  const message = document.getElementById("maintenanceMessage");
  const hint = document.getElementById("maintenanceHint");
  const signal = document.getElementById("signalText");
  let active = false;
  let sequence = 0;
  window.laRocaMaintenanceBlocked = false; // Permitir reproducción mientras se consulta el estado inicial.
  function requestState(language) {
    return new Promise((resolve, reject) => {
      const callback = "laRocaMaintenanceCb" + (++sequence);
      const node = document.createElement("script");
      let settled = false;
      const finish = (error, result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        node.remove();
        delete window[callback];
        error ? reject(error) : resolve(result);
      };
      window[callback] = data => finish(null, data);
      node.onerror = () => finish(new Error("No se pudo consultar el estado"));
      const timer = setTimeout(() => finish(new Error("Consulta agotada")), TIMEOUT_MS);
      const translationParam = language === "es" ? "" : "&idioma=" + encodeURIComponent(language);
      node.src = ENDPOINT + "?accion=estadoMantenimiento&callback=" + callback + translationParam + "&t=" + Date.now();
      document.head.appendChild(node);
    });
  }
  async function check() {
    try {
      const language = LRI18n.language;
      const result = await requestState(language);
      if (!result || result.ok !== true || typeof result.mantenimiento !== "boolean") {
        throw new Error("Respuesta inválida");
      }
      const nowActive = result.mantenimiento;
      if (nowActive) {
        window.laRocaMaintenanceBlocked = true;
        document.body.classList.add("maintenance-active");
        document.body.classList.remove("maintenance-checking");
        LRI18n.text(signal, "LA ROCA ONLINE · EN MANTENIMIENTO");
        if (result.mensaje) LRI18n.rawText(message, String(language !== "es" && language === LRI18n.language && typeof result.mensajeTraducido === "string" ? result.mensajeTraducido : result.mensaje));
        else LRI18n.text(message, "Estamos realizando tareas de mantenimiento. Volveremos pronto.");
        LRI18n.text(hint, "Esta pantalla se actualizará automáticamente.");
        if (typeof window.laRocaStopForMaintenance === "function") {
          await window.laRocaStopForMaintenance();
        } else {
          const audio = document.getElementById("radioAudio");
          audio?.pause();
        }
      } else {
        const wasBlocked = window.laRocaMaintenanceBlocked;
        window.laRocaMaintenanceBlocked = false;
        document.body.classList.remove("maintenance-active", "maintenance-checking");
        if (wasBlocked && typeof window.laRocaRestoreAfterMaintenance === "function") {
          window.laRocaRestoreAfterMaintenance();
        }
      }
      active = nowActive;
    } catch (error) {
      console.warn("Estado de mantenimiento:", error);
      if (document.body.classList.contains("maintenance-checking")) {
        LRI18n.text(message, "No pudimos verificar el estado de la radio. Estamos intentando nuevamente.");
        LRI18n.text(hint, "Comprobando la conexión...");
      }
      // Si ya se conoce el estado, se conserva ante fallas temporales.
    }
  }
  document.addEventListener("laroca:language", () => { void check(); });
  void check();
  setInterval(() => { if (!document.hidden) void check(); }, INTERVAL_MS);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) void check();
  });
})();
