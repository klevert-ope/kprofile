import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/content/projects";
import profile from "../../public/profile.png";
import { site } from "@/lib/site";

export const metadata = {
  title: { absolute: "Klevert Opee · Senior Software Engineer" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Klevert Opee · Senior Software Engineer",
    description: site.description,
    url: "/",
    type: "website",
    images: ["/social.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Klevert Opee · Senior Software Engineer",
    description: site.description,
    images: ["/social.png"],
  },
};

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Senior Software Engineer",
    sameAs: [site.github, site.linkedin],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <main className="profile">
        <header className="profile-header">
          <a className="profile-path" href="#about">
            <span aria-hidden="true">~/</span>klevert
          </a>
          <nav aria-label="On this page">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="intro" id="about" aria-labelledby="name">
          <div className="prompt" aria-hidden="true">
            <span>$</span> whoami
          </div>
          <div className="intro-content">
            <div>
              <h1 id="name">
                {site.name}
                <span aria-hidden="true">_</span>
              </h1>
              <p className="role">
                Senior Software Engineer <span>·</span> {site.location}
              </p>
            </div>
            <Image
              className="portrait"
              src={profile}
              alt=""
              width={128}
              height={128}
              priority
            />
          </div>
          <p className="bio">
            I build financial infrastructure and distributed systems, with 5+
            years across digital-asset trading, settlement, accounting, and
            reconciliation.
          </p>
        </section>

        <div className="profile-grid">
          <section className="work" id="work" aria-labelledby="work-title">
            <h2 id="work-title">
              <span aria-hidden="true">./</span>experience
            </h2>
            <ul className="experience">
              <li>
                <p className="date">2025–present</p>
                <h3>Senior Full Stack Software Engineer</h3>
                <p>Mudhafar Almansoori Digital Assets Trading DMCC</p>
              </li>
              <li>
                <p className="date">2019–2024</p>
                <h3>Junior to Full Stack Developer</h3>
                <p>Uwezo Endelevu Consultancy</p>
              </li>
            </ul>
            <h2>
              <span aria-hidden="true">./</span>stack
            </h2>
            <p className="stack">
              Java / Spring Boot · Python · Go · Rust · TypeScript · PostgreSQL
              · Linux
            </p>
            <p className="education">
              BSc Computer Science · Kabarak University
            </p>
          </section>

          <section
            className="projects"
            id="projects"
            aria-labelledby="projects-title"
          >
            <h2 id="projects-title">
              <span aria-hidden="true">./</span>projects
            </h2>
            <ul>
              {projects.map((project) => (
                <li key={project.slug}>
                  <div className="project-heading">
                    <h3>{project.name}</h3>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <p>{project.summary}</p>
                  {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          aria-label={`${project.name} ${link.label}`}
                        >
                          {link.label} <ArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title">
            <span aria-hidden="true">./</span>contact
          </h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.github}>
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={site.linkedin}>
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          </ul>
        </footer>
      </main>
    </>
  );
}
