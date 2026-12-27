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
import { firebaseConfig } from "./firebase-config.js";
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getMessaging, getToken, deleteToken, isSupported, onMessage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging.js";

const API = "https://script.google.com/macros/s/AKfycbx0-d8po6vpmYUR62a36cSUv1dWK_cEFmFVp6CwUE6h3yPJcEVzoB_HOIGk-P7rOd6tlw/exec";
const VAPID = "BPM5mI6M9CwqElWR2QjHdxIDxIyUb4pyU_JwdFc-Eih4apJu5LAWY5rQgZhUpLCFgDsB-Xr8L-RU5H-5bO4WodI";
const KEY = "laroca.push.identity.v1";
const button = document.getElementById("lrPushToggle");
const label = document.getElementById("lrPushStatus");
const icon = document.getElementById("lrPushIcon");
let messaging, registration, identity, active = false, busy = true;

function render(message) {
  button.disabled = busy || !messaging;
  button.setAttribute("aria-pressed", String(active));
  const blocked = typeof Notification !== "undefined" && Notification.permission === "denied";
  icon.textContent = blocked ? "🔕" : active ? "🔔" : "🔕";
  icon.style.color = blocked ? "#ef4444" : active ? "#22c55e" : "#94a3b8";
  icon.style.filter = active && !blocked ? "drop-shadow(0 0 5px #22c55e)" : "grayscale(1)";
  LRI18n.text(label, message || (blocked ? "Permiso bloqueado · revisar navegador" : active ? "Activadas · tocar para desactivar" : "Desactivadas · tocar para activar"));
}

function getIdentity() {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const saved = JSON.parse(raw);
    if (/^[0-9a-f-]{36}$/i.test(saved.dispositivoId) && /^[0-9a-f]{64}$/i.test(saved.secreto)) return saved;
    throw new Error("Identidad local inválida.");
  }
  const value = {
    dispositivoId: crypto.randomUUID(),
    secreto: Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2,"0")).join("")
  };
  localStorage.setItem(KEY, JSON.stringify(value));
  return value;
}

async function request(accion, extra = {}) {
  const response = await fetch(API, {
    method: "POST",
    headers: {"Content-Type": "text/plain;charset=UTF-8"},
    body: JSON.stringify({accion, dispositivoId: identity.dispositivoId, secreto: identity.secreto, ...extra}),
    redirect: "follow",
    signal: AbortSignal.timeout(25000)
  });
  if (!response.ok) throw new Error("No se pudo consultar el servidor.");
  const result = await response.json();
  if (result.ok !== true || typeof result.suscrito !== "boolean") throw new Error(result.error || "Respuesta inválida del servidor.");
  return result.suscrito;
}

async function registerToken() {
  const token = await getToken(messaging, {vapidKey: VAPID, serviceWorkerRegistration: registration});
  if (!token) throw new Error("No se obtuvo el token de notificaciones.");
  return request("registrarPush", {token});
}

async function toggle() {
  if (busy || !messaging) return;
  busy = true;
  render("Procesando...");
  let detail;
  try {
    if (active) {
      active = await request("desactivarPush");
      try { await deleteToken(messaging); } catch (_) {}
    } else {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        detail = permission === "denied" ? "Permiso bloqueado · revisar navegador" : "Permiso no concedido";
      } else {
        identity = identity || getIdentity();
        active = await registerToken();
      }
    }
  } catch (error) {
    detail = "No se pudo completar · volver a intentar";
    alert(LRI18n.t("Notificaciones") + ": " + LRI18n.t(error.message || "No se pudo completar la operación."));
  } finally {
    busy = false;
    render(detail);
  }
}

async function init() {
  let detail;
  try {
    if (!window.isSecureContext || !("Notification" in window) || !("serviceWorker" in navigator) || !await isSupported()) {
      detail = "No disponibles en este navegador";
      return;
    }
    registration = await Promise.race([
      navigator.serviceWorker.register("./service-worker.js", {updateViaCache:"none"}).then(() => navigator.serviceWorker.ready),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Service Worker no disponible")), 15000))
    ]);
    const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    messaging = getMessaging(app);
    identity = getIdentity();
    onMessage(messaging, payload => {
      if (!active || Notification.permission !== "granted") return;
      const n = payload.notification || {};
      registration.showNotification(n.title || "La Roca Online", {
        body: n.body || "", icon: "./icons/icon-192.png",
        data: {larocaForeground:true}
      }).catch(() => {});
    });
    active = await request("estadoPush");
    if (active && Notification.permission === "granted") active = await registerToken();
    else if (active && Notification.permission !== "granted") active = await request("desactivarPush");
  } catch (_) {
    detail = "Estado no confirmado · volver a intentar";
  } finally {
    busy = false;
    render(detail);
  }
}
button.addEventListener("click", toggle);
void init();
