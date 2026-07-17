import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Shell } from "@/components/Shell";
import { getStore } from "@/lib/store-data";
import {
  Phone,
  MessageCircle,
  Mail,
  Copy,
  MapPin,
  Navigation,
  Globe,
  Clock,
  User,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";
import whatsappIcon from "@/assets/whatsapp.webp";

export const Route = createFileRoute("/store/$id")({
  head: ({ params }) => ({
    meta: [
      { name: "description", content: `LRT Perfumes store details, contact, and directions.` },
    ],
  }),
  component: StorePage,
});

function StorePage() {
  const { id } = Route.useParams();
  const { data: s } = useQuery({ queryKey: ["store", id], queryFn: () => getStore(id) });
  const [copied, setCopied] = useState(false);

  if (!s) {
    return (
      <Shell back="/" title="Store">
        <div className="rounded-2xl border border-border p-10 text-center text-muted-foreground">
          Store not found
        </div>
      </Shell>
    );
  }

  const country = `/country/${s.country}` as const;
  const tel = s.phone ? `tel:${s.phone.replace(/\s/g, "")}` : undefined;
  const wa = s.whatsapp ? `https://wa.me/${s.whatsapp.replace(/[^\d]/g, "")}` : undefined;
  const mailto = s.email ? `mailto:${s.email}` : undefined;

  const copyPhone = async () => {
    if (!s.phone) return;
    await navigator.clipboard.writeText(s.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Shell back={country} title={s.name}>
      {/* Hero */}
      <section className="mb-6 overflow-hidden rounded-3xl bg-gradient-dark text-white shadow-card animate-fade-in">
        <div className="relative aspect-[16/9] w-full">
          {s.image ? (
            <img src={s.image} alt={s.name} className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full w-full place-items-center">
              <img src={logo} alt="LRT" className="h-24 w-24 object-contain drop-shadow-[0_4px_20px_rgba(212,175,55,0.4)]" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <h1 className="font-display text-2xl font-semibold">{s.name}</h1>
            <div className="mt-1 flex items-center gap-1 text-xs opacity-90">
              <MapPin className="h-3 w-3" /> {s.city}
            </div>
          </div>
        </div>
        {s.description && (
          <p className="p-5 text-sm text-white/80">{s.description}</p>
        )}
      </section>

      {/* Quick actions */}
      <section className="mb-6 grid grid-cols-2 gap-3 animate-fade-in">
        <QuickBtn href={tel} icon={Phone} label="Call Now" primary />
        <QuickBtn href={wa} icon={WhatsappIcon} label="WhatsApp" />
        <QuickBtn href={s.mapsUrl} icon={Navigation} label="Directions" />
        <QuickBtn href={s.website} icon={Globe} label="Website" />
      </section>

      {/* Contact */}
      <SectionCard title="Contact">
        {s.phone && (
          <Row icon={Phone} label="Phone" value={s.phone}>
            <button
              onClick={copyPhone}
              className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1.5 text-xs hover:bg-gold hover:text-accent-foreground"
            >
              <Copy className="h-3 w-3" /> {copied ? "Copied" : "Copy"}
            </button>
          </Row>
        )}
        {/* {s.whatsapp && (
          <Row icon={MessageCircle} label="WhatsApp" value={s.whatsapp} href={wa} />
        )} */}
        {s.email && <Row icon={Mail} label="Email" value={s.email} href={mailto} />}
      </SectionCard>

      {/* Location */}
      {(s.address || s.mapEmbed) && (
        <SectionCard title="Location">
          {s.address && <Row icon={MapPin} label="Address" value={s.address} />}
          {s.mapEmbed && (
            <div className="mt-3 overflow-hidden rounded-xl border border-border">
              <iframe
                src={s.mapEmbed}
                className="aspect-video w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${s.name} map`}
              />
            </div>
          )}
          {s.mapsUrl && (
            <a
              href={s.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm text-gold hover:underline"
            >
              Open in Google Maps <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </SectionCard>
      )}

      {/* Business info */}
      {(s.hours || s.manager || (s.services && s.services.length)) && (
        <SectionCard title="Business Information">
          {s.hours && <Row icon={Clock} label="Working Hours" value={s.hours} />}
          {s.manager && <Row icon={User} label="Store Manager" value={s.manager} />}
          {s.services && s.services.length > 0 && (
            <div className="flex items-start gap-3 py-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div className="min-w-0 flex-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  Services
                </div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {s.services.map((sv) => (
                    <span
                      key={sv}
                      className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs"
                    >
                      {sv}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </SectionCard>
      )}

      {/* Social */}
      {(s.instagram || s.facebook || s.tiktok || s.snapchat || s.youtube || s.linkedin) && (
        <SectionCard title="Follow Us">
          <div className="grid grid-cols-3 gap-3 pt-1 sm:grid-cols-6">
            <Social href={s.instagram} icon={InstagramIcon} label="Instagram" />
            <Social href={s.facebook} icon={FacebookIcon} label="Facebook" />
            <Social href={s.tiktok} icon={TikTokIcon} label="TikTok" />
            <Social href={s.snapchat} icon={SnapchatIcon} label="Snapchat" />
            <Social href={s.youtube} icon={YoutubeIcon} label="YouTube" />
            <Social href={s.linkedin} icon={LinkedinIcon} label="LinkedIn" />
          </div>
        </SectionCard>
      )}
    </Shell>
  );
}

function QuickBtn({
  href,
  icon: Icon,
  label,
  primary,
}: {
  href?: string;
  icon: any;
  label: string;
  primary?: boolean;
}) {
  if (!href) return null;
  const cls = primary
    ? "bg-foreground text-gold shadow-card hover:shadow-gold"
    : "bg-card border border-border hover:border-gold hover:shadow-gold";
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-4 text-sm font-medium transition-all hover:-translate-y-0.5 ${cls}`}
    >
      <Icon className="h-4 w-4" /> {label}
    </a>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-4 rounded-2xl border border-border bg-card p-5 shadow-card animate-fade-in">
      <h2 className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {title}
      </h2>
      <div className="divide-y divide-border">{children}</div>
    </section>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  href,
  children,
}: {
  icon: any;
  label: string;
  value: string;
  href?: string;
  children?: React.ReactNode;
}) {
  const content = (
    <>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <div className="min-w-0 flex-1">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-1 whitespace-pre-line break-words text-base leading-6 text-foreground">{value}</div>
      </div>
      {children}
    </>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="flex items-start gap-3 py-3 hover:text-gold"
    >
      {content}
    </a>
  ) : (
    <div className="flex items-start gap-3 py-3">{content}</div>
  );
}

function Social({ href, icon: Icon, label }: { href?: string; icon: any; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-1.5 rounded-xl border border-border bg-muted p-3 transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-card hover:shadow-gold"
      aria-label={label}
    >
      <Icon className="h-8 w-8 rounded-lg" />
      <span className="text-[10px] text-muted-foreground">{label}</span>
    </a>
  );
}

function InstagramIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#igGrad)" />
      <rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="16.2" cy="7.8" r="0.9" fill="#fff" />
    </svg>
  );
}

function WhatsappIcon(props: any) {
  return <img src={whatsappIcon} alt="WhatsApp" className={props.className} />;
}

function FacebookIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path
        d="M15.5 8.5h-1.6c-.5 0-.9.4-.9 1v1.6h2.4l-.3 2.4h-2.1V19h-2.5v-5.5H8.5v-2.4h2v-1.8c0-2 1.2-3.1 3-3.1.9 0 1.6.1 1.8.1v2.2z"
        fill="#fff"
      />
    </svg>
  );
}

function YoutubeIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" rx="6" fill="#FF0000" />
      <path d="M10 8.5l6 3.5-6 3.5v-7z" fill="#fff" />
    </svg>
  );
}

function LinkedinIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" rx="6" fill="#0A66C2" />
      <circle cx="7.5" cy="7.5" r="1.4" fill="#fff" />
      <rect x="6.3" y="10.2" width="2.4" height="7.3" fill="#fff" />
      <path
        d="M11.2 10.2h2.3v1c.5-.7 1.3-1.2 2.4-1.2 1.8 0 3.1 1.2 3.1 3.6v4h-2.4v-3.6c0-1-.4-1.7-1.4-1.7-.8 0-1.3.6-1.5 1.1-.1.2-.1.5-.1.8v3.4h-2.4v-7.4z"
        fill="#fff"
      />
    </svg>
  );
}

function TikTokIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" rx="6" fill="#000" />
      <path
        d="M16.6 6.32c.62.86 1.5 1.4 2.4 1.48v2.3a5.3 5.3 0 0 1-2.4-.58v4.1c0 2.1-1.7 3.8-3.85 3.8a3.85 3.85 0 0 1-1-7.56v2.42a1.55 1.55 0 1 0 1.1 1.48V4h2.3c.03.42.1.83.25 1.22.15.4.37.76.65 1.1z"
        fill="#FE2C55"
      />
      <path
        d="M15.9 6.02c.62.86 1.5 1.4 2.4 1.48v2.3a5.3 5.3 0 0 1-2.4-.58v4.1c0 2.1-1.7 3.8-3.85 3.8a3.85 3.85 0 0 1-1-7.56v2.42a1.55 1.55 0 1 0 1.1 1.48V3.7h2.3c.03.42.1.83.25 1.22.15.4.37.76.65 1.1z"
        fill="#25F4EE"
        opacity="0.75"
      />
      <path
        d="M16.25 6.17c.62.86 1.5 1.4 2.4 1.48v2.3a5.3 5.3 0 0 1-2.4-.58v4.1c0 2.1-1.7 3.8-3.85 3.8a3.85 3.85 0 0 1-1-7.56v2.42a1.55 1.55 0 1 0 1.1 1.48V3.85h2.3c.03.42.1.83.25 1.22.15.4.37.76.65 1.1z"
        fill="#fff"
      />
    </svg>
  );
}

function SnapchatIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" rx="6" fill="#FFFC00" />
      <path
        d="M12 5c1.9 0 3.4 1.6 3.4 3.6v1.5c.4.1.8.2 1.2.2.3 0 .5.3.4.6-.1.5-.8.7-1.4.7l-.5-.02c.35 1.1 1.25 2 2.3 2.3.2.1.3.4.1.6-.3.5-1.2.7-2 .8-.05.15-.1.3-.15.4a.28.28 0 0 1-.3.15c-.2-.05-.4-.07-.6-.07-.3 0-.6.05-.85.15-.55.2-1 .65-1.9.8-.25.05-.5.05-.75 0-.9-.15-1.35-.6-1.9-.8-.25-.1-.55-.15-.85-.15-.2 0-.4.02-.6.07a.26.26 0 0 1-.3-.15c-.06-.1-.1-.25-.15-.4-.8-.1-1.7-.3-2-.8-.15-.2-.05-.5.1-.6 1.05-.3 1.95-1.2 2.3-2.3l-.5.02c-.6 0-1.3-.2-1.4-.7-.05-.3.15-.6.4-.6.4 0 .8-.1 1.2-.2V8.6C8.6 6.6 10.1 5 12 5z"
        fill="#fff"
      />
    </svg>
  );
}
