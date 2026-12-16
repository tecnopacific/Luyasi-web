import { site } from "@/app/config";

type Network = (typeof site.social)[number]["name"];

// Íconos dibujados con formas simples, del color del texto (currentColor).
const ICONS: Record<Network, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </>
  ),
  TikTok: (
    <path
      d="M14 3h3c.3 2.2 1.7 3.7 4 4v3c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6h.5v3.1H11a2.9 2.9 0 1 0 3 2.9V3z"
      fill="currentColor"
    />
  ),
  Facebook: (
    <path
      d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4A20 20 0 0 0 14.3 4.3c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"
      fill="currentColor"
    />
  ),
  YouTube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
      <path d="M10 9v6l5.2-3L10 9z" fill="var(--social-play, #622e4c)" />
    </>
  ),
};

export function SocialLinks({ label, on }: { label: string; on: string }) {
  return (
    <ul className="social-links" aria-label={label}>
      {site.social.map((network) => (
        <li key={network.name}>
          <a href={network.url} target="_blank" rel="noopener noreferrer" aria-label={`Luyasi ${on} ${network.name}`} title={network.name}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              {ICONS[network.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
