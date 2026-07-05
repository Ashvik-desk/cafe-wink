import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  variant: "light" | "dark";
  withPhone?: boolean;
  className?: string;
}

const iconProps = { width: 18, height: 18, viewBox: "0 0 24 24" } as const;

function InstagramIcon() {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg {...iconProps} fill="currentColor" aria-hidden>
      <path d="M14 8.5V6.7c0-.8.2-1.2 1.4-1.2H17V2.3h-2.6c-3 0-4.2 1.6-4.2 4.2v2H8.2v3.2h2V22h3.6v-10.3H16l.5-3.2H14z" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg {...iconProps} fill="currentColor" aria-hidden>
      <path d="M12 2C6.5 2 4 5.6 4 9.1c0 2.1.8 4 2.6 4.7.3.1.5 0 .6-.3l.2-.9c.1-.3 0-.4-.2-.6-.5-.6-.8-1.3-.8-2.3 0-3 2.2-5.6 5.8-5.6 3.2 0 4.9 1.9 4.9 4.5 0 3.4-1.5 6.2-3.7 6.2-1.2 0-2.2-1-1.9-2.3.3-1.5 1-3.1 1-4.2 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.5c-.3 1.4-.1 3.1 0 3.3.1.1.2.1.3 0 .1-.1 1.7-2.1 2.2-4l.8-3.2c.4.8 1.6 1.4 2.8 1.4 3.7 0 6.3-3.4 6.3-7.9C20.4 5.2 17 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg {...iconProps} fill="currentColor" aria-hidden>
      <path d="M6.94 5A1.94 1.94 0 113 5a1.94 1.94 0 013.94 0zM3.3 8.5h3.3V21H3.3V8.5zM9.3 8.5h3.16v1.7h.05c.44-.83 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5V21h-3.3v-4.9c0-1.2 0-2.7-1.65-2.7s-1.9 1.3-1.9 2.6V21H9.3V8.5z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg {...iconProps} fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

export function SocialLinks({ variant, withPhone = false, className }: SocialLinksProps) {
  const linkClasses = cn(
    "flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300",
    variant === "light"
      ? "border border-white/18 text-white hover:border-gold hover:bg-gold"
      : "border-[1.5px] border-line text-emerald hover:border-emerald hover:bg-emerald hover:text-white"
  );

  const links = [
    { href: SITE.social.instagram, label: "Instagram", icon: <InstagramIcon />, external: true },
    { href: SITE.social.facebook, label: "Facebook", icon: <FacebookIcon />, external: false },
    { href: SITE.social.pinterest, label: "Pinterest", icon: <PinterestIcon />, external: true },
    { href: SITE.social.linkedin, label: "LinkedIn", icon: <LinkedInIcon />, external: true },
  ];

  return (
    <div className={cn("flex gap-3", className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          className={linkClasses}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link.icon}
        </a>
      ))}
      {withPhone ? (
        <a href={`tel:${SITE.phone}`} aria-label="Phone" className={linkClasses}>
          <PhoneIcon />
        </a>
      ) : null}
    </div>
  );
}
