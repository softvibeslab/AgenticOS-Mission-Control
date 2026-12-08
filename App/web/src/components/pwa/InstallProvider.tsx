"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };
type InstallState = { ready: boolean; standalone: boolean; installed: boolean; showWelcome: boolean; canInstall: boolean; busy: boolean; message: string; platform: "ios" | "mac" | "android" | "other"; install: () => Promise<void>; dismiss: () => void };
const InstallContext = createContext<InstallState | null>(null);
// The old seen flag was written on impression, so it cannot prove dismissal.
const DISMISSED_KEY = "agenticos:install-invite-dismissed";
const INSTALLED_KEY = "agenticos:install-confirmed";
const LEGACY_KEY = "agenticos:install-snoozed-until";
function readPreference(key: string) { try { return localStorage.getItem(key); } catch { return null; } }
function remember(key: string, value: string) { try { localStorage.setItem(key, value); } catch { /* Works for the current visit when storage is unavailable. */ } }

export function InstallProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [standalone, setStandalone] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [available, setAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [platform, setPlatform] = useState<InstallState["platform"]>("other");
  const deferred = useRef<InstallEvent | null>(null);
  const prompting = useRef(false);
  const dismiss = useCallback(() => { remember(DISMISSED_KEY, "1"); setShowWelcome(false); }, []);

  useEffect(() => {
    const media = window.matchMedia("(display-mode: standalone)");
    const detectStandalone = () => {
      const active = media.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
      setStandalone(active);
      if (active) { setInstalled(true); remember(INSTALLED_KEY, "1"); }
    };
    const beforeInstall = (event: Event) => {
      event.preventDefault(); deferred.current = event as InstallEvent; setAvailable(true);
      // A new browser install event overrides a remembered install (for example after uninstall).
      setInstalled(false); remember(INSTALLED_KEY, "0");
    };
    const onInstalled = () => {
      deferred.current = null; setAvailable(false); setInstalled(true); remember(INSTALLED_KEY, "1");
      setMessage("La instalación se completó.");
    };
    window.addEventListener("beforeinstallprompt", beforeInstall);
    const syncPreferences = (e: StorageEvent) => {
      if (e.key === INSTALLED_KEY || e.key === null) setInstalled(readPreference(INSTALLED_KEY) === "1");
      if (e.key === DISMISSED_KEY || e.key === null) setShowWelcome(!readPreference(DISMISSED_KEY) && !readPreference(LEGACY_KEY));
    };
    window.addEventListener("storage", syncPreferences);
    window.addEventListener("appinstalled", onInstalled);
    media.addEventListener?.("change", detectStandalone);
    const timer = window.setTimeout(() => {
      setInstalled(readPreference(INSTALLED_KEY) === "1");
      detectStandalone();
      const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      setPlatform(ios ? "ios" : /Android/.test(navigator.userAgent) ? "android" : /Mac/.test(navigator.platform) ? "mac" : "other");
      // Existing dismissals are respected, even if their old seven-day timeout has elapsed.
      setShowWelcome(!readPreference(DISMISSED_KEY) && !readPreference(LEGACY_KEY));
      setReady(true);
    }, 250);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator && window.isSecureContext) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => { /* Manual guidance remains available. */ });
    }
    return () => {
      clearTimeout(timer); window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", onInstalled); media.removeEventListener?.("change", detectStandalone);
      window.removeEventListener("storage", syncPreferences);
    };
  }, []);

  async function install() {
    const event = deferred.current;
    if (!event || prompting.current) return;
    prompting.current = true; setBusy(true); setMessage("");
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === "accepted") setMessage("Completa la instalación en el cuadro de tu navegador.");
      else setMessage("Puedes instalarla después desde Perfil o desde el menú de tu navegador.");
    } catch {
      setMessage("El navegador no pudo abrir el instalador. Usa los pasos de instalación manual.");
    } finally {
      deferred.current = null; setAvailable(false); prompting.current = false; setBusy(false);
    }
  }
  return <InstallContext.Provider value={{ ready, standalone, installed, showWelcome, canInstall: available, busy, message, platform, install, dismiss }}>{children}</InstallContext.Provider>;
}
export function useInstall() {
  const value = useContext(InstallContext);
  if (!value) throw new Error("InstallProvider is required");
  return value;
}
