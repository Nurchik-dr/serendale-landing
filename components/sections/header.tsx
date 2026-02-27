import { FaDiscord, FaGithub, FaReddit, FaTwitter } from "react-icons/fa";

const navItems = ["Product", "Solutions", "Pricing", "Resources"];

const socials = [
  { label: "GitHub", href: "https://github.com/Nurchik-dr", icon: FaGithub },
  { label: "Discord", href: "https://discord.com", icon: FaDiscord },
  { label: "Reddit", href: "https://reddit.com", icon: FaReddit },
  { label: "Twitter", href: "https://twitter.com", icon: FaTwitter },
];
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="text-lg font-semibold tracking-wide text-white">
          Serendale
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-10 text-sm text-white/75">
            {navItems.map((item) => (
              <li key={item}>
                <a href="#" className="transition hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socials.map((social) => {
            const Icon = social.icon;

            return (
              <a
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/90 transition hover:border-white/30 hover:bg-white/15"
                aria-label={social.label}
                key={social.label}
                href={social.href}
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
