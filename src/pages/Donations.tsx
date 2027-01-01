import { Globe, Heart, Send, PlaySquare } from "lucide-react";
import { SupportMethodRow } from "../components/donations/SupportMethodRow";
import { SettingsGroup } from "../components/settings/SettingsGroup";
import { Button } from "../components/ui/Button";
import { openExternal } from "../lib/openExternal";

/** Support Prime Tube — Prime Monir's own links only. */
export default function Donations() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-chrome-neutral-100">Support Prime Tube</h1>
        <p className="mt-1 max-w-2xl text-sm text-chrome-neutral-400">Prime Tube is built by Prime Monir. Your support keeps development going.</p>
      </header>
      <SettingsGroup>
        <SupportMethodRow icon={<Globe size={20} />} title="Prime Monir Website" badge="Official"
          description="primemonir.netlify.app — apps, updates and contact"
          action={<Button onClick={() => void openExternal("https://primemonir.netlify.app/")}><Heart className="h-4 w-4" />Visit</Button>} />
        <SupportMethodRow icon={<Send size={20} />} title="Telegram" description="@Primemonir — message for support or service"
          action={<Button variant="tonal" onClick={() => void openExternal("https://t.me/Primemonir")}>Open</Button>} />
        <SupportMethodRow icon={<PlaySquare size={20} />} title="YouTube" description="PM Tech — subscribe and share"
          action={<Button variant="tonal" onClick={() => void openExternal("https://youtube.com/@pm-tech01")}>Open</Button>} />
      </SettingsGroup>
      <p className="flex items-center gap-2 text-sm text-chrome-neutral-400"><Heart className="h-4 w-4 shrink-0 text-primary" />Thank you for supporting Prime Tube.</p>
    </div>
  );
}
