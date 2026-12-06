import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = {
  title: { absolute: "Klevert Opee" },
  description: site.description,
};

const links = [
  { label: "GitHub", href: site.github, Icon: Github },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
];

export default function Home() {
  return (
    <main className="profile">
      <div className="profile-content">
        <header className="identity">
          <span className="identity-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M10 13v22m0-10 11-12M10 25l11 10"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="32.5"
                cy="24"
                r="8"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </span>
          <div>
            <h1>{site.name}</h1>
            <p>{site.location}</p>
          </div>
        </header>
        <p className="introduction">
          I collect questions, follow unlikely connections, and enjoy the moment
          something familiar starts to look new.
        </p>
        <nav aria-label="Find Klevert online" className="profile-links">
          {links.map(({ label, href, Icon }) => (
            <a key={label} href={href}>
              <Icon
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                focusable="false"
              />
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </main>
  );
}
