import { FacebookLogoIcon, InstagramLogoIcon } from "@phosphor-icons/react";
export default function Footer() {
  const socials = [
    { label: "Facebook", href: "https://facebook.com", Icon: FacebookLogoIcon },
    {
      label: "Instagram",
      href: "https://instagram.com",
      Icon: InstagramLogoIcon,
    },
  ];
  return (
    <div className="flex gap-4">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          aria-label={social.label}
          className="text-muted-foreground hover:text-primary"
        >
          <social.Icon size={24} />
        </a>
      ))}
    </div>
  );
}
