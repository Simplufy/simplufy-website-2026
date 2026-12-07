import type { LucideIcon } from "lucide-react";
import { Bot, CalendarCheck, CodeXml, PhoneCall, SquareKanban } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import {
  siClaude,
  siFacebook,
  siGoogle,
  siGoogleads,
  siGooglegemini,
  siGooglemaps,
  siInstagram,
  siMeta,
  siNextdotjs,
  siPerplexity,
  siTiktok,
} from "simple-icons";

/** Platform marks shown on each service card. Brand marks from simple-icons (CC0). */
type Mark = { brand: SimpleIcon } | { icon: LucideIcon; label: string } | { text: string };

const marks: Record<string, Mark[]> = {
  "web-development": [{ brand: siNextdotjs }, { icon: CodeXml, label: "Custom build" }],
  "crm-solutions": [{ text: "HighLevel" }, { icon: SquareKanban, label: "Pipelines" }, { icon: CalendarCheck, label: "Calendars" }],
  "google-ppc-management": [{ brand: siGoogleads }, { brand: siGoogle }],
  "meta-advertising": [{ brand: siMeta }, { brand: siFacebook }, { brand: siInstagram }],
  "google-local-service-ads": [{ brand: siGoogle }, { brand: siGooglemaps }, { icon: PhoneCall, label: "Call tracking" }],
  "tiktok-ad-management": [{ brand: siTiktok }],
  "seo-aeo-geo": [{ brand: siGoogle }, { brand: siGooglegemini }, { brand: siPerplexity }],
  "ai-implementation-agent-orchestration": [{ brand: siClaude }, { brand: siGooglegemini }, { icon: Bot, label: "AI agents" }],
};

export function ServiceLogos({ slug, max, size }: { slug: string; max?: number; size?: "lg" }) {
  const all = marks[slug];
  if (!all) return null;
  const list = max ? all.slice(0, max) : all;
  return (
    <span className={`slogos${size ? " slogos--" + size : ""}`}>
      {list.map((m, i) => {
        if ("brand" in m)
          return (
            <span className="slogo" key={i} title={m.brand.title}>
              <svg viewBox="0 0 24 24" role="img" aria-label={m.brand.title} fill={`#${m.brand.hex}`}>
                <path d={m.brand.path} />
              </svg>
            </span>
          );
        if ("icon" in m) {
          const Icon = m.icon;
          return (
            <span className="slogo slogo--icon" key={i} title={m.label}>
              <Icon aria-label={m.label} role="img" />
            </span>
          );
        }
        return (
          <span className="slogo slogo--text" key={i}>
            {m.text}
          </span>
        );
      })}
    </span>
  );
}
