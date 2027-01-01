import { useEffect, useState } from "react";
import { openExternal } from "../../lib/openExternal";
import pkg from "../../../package.json";

/** Prime Tube Desktop update check: Admin API first, GitHub config fallback.
 *  Newer version -> popup -> download installer -> user installs over. */
const SOURCES = [
  "https://primemonir.netlify.app/api/app-updates",
  "https://raw.githubusercontent.com/primemonir/PrimeTube-Desktop/main/update.json",
];
const CURRENT = (pkg as { version: string }).version;

function newer(a: string, b: string): boolean {
  const pa = a.replace(/[^0-9.]/g, "").split(".").map(Number);
  const pb = b.replace(/[^0-9.]/g, "").split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0);
  }
  return false;
}

type Info = { version: string; url: string; notes: string };

async function fetchInfo(): Promise<Info | null> {
  let best: Info | null = null;
  for (const src of SOURCES) {
    try {
      const r = await fetch(src, { cache: "no-store" });
      if (!r.ok) continue;
      const j: any = await r.json();
      const app = Array.isArray(j.apps)
        ? j.apps.find((x: any) => x.id === "prime-tube-desktop")
        : j;
      if (!app) continue;
      const version = String(app.latestVersionName || app.version || "");
      const url = String(app.updateUrl || app.url || app.fallbackUrl || "");
      if (!version || !url) continue;
      const notes = Array.isArray(app.changelog) ? app.changelog.join("\n") : String(app.notes || "");
      if (!best || newer(version, best.version)) best = { version, url, notes };
    } catch { /* next source */ }
  }
  return best && newer(best.version, CURRENT) ? best : null;
}

export function PrimeUpdateCheck() {
  const [info, setInfo] = useState<Info | null>(null);
  useEffect(() => {
    const t = setTimeout(() => { void fetchInfo().then(setInfo); }, 5000);
    const iv = setInterval(() => { void fetchInfo().then((i) => i && setInfo(i)); }, 6 * 3600 * 1000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []);
  if (!info) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-[440px] rounded-3xl bg-surface-container p-6 shadow-2xl">
        <img src="/logo.png" alt="" className="mb-3 h-14 w-14 rounded-2xl" />
        <h2 className="text-xl font-bold">Prime Tube update available</h2>
        <p className="mt-1 text-sm opacity-80">Version {info.version} (you have {CURRENT})</p>
        {info.notes && <p className="mt-3 whitespace-pre-line text-sm opacity-90">{info.notes}</p>}
        <div className="mt-5 flex gap-3">
          <button className="flex-1 rounded-full bg-[#00875a] px-4 py-2.5 font-semibold text-white"
            onClick={() => void openExternal(info.url)}>Download &amp; Install</button>
          <button className="rounded-full px-4 py-2.5 font-semibold opacity-80"
            onClick={() => setInfo(null)}>Later</button>
        </div>
      </div>
    </div>
  );
}
