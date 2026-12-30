import ParticlePortrait from "@/components/ParticlePortrait";
import { OpenSourceCard, ProjectSection } from "@/components/ProjectSection";
import { education, experience, profile, skills } from "@/data/profile";
import { featured, more, openSource } from "@/data/projects";

// Face area of the portrait (0..1 image coordinates), drawn with more particles
const FACE = { x: 0.431, y: 0.278, rx: 0.174, ry: 0.254 };
const TINT: [number, number, number] = [0.92, 0.97, 0.82];

const nav = [
  { href: "#work", label: "Work" },
  { href: "#open-source", label: "Open source" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <a href="#top" className="brand">
            {profile.name}
          </a>
          <nav aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-text">
              <p className="kicker">
                {profile.location} · {profile.availability}
              </p>
              <h1>{profile.name}</h1>
              <p className="role">
                {profile.role} building with {profile.stack}
              </p>
              <p className="lede">{profile.summary}</p>
              <p className="actions">
                <a className="btn primary" href="#work">
                  See my work
                </a>
                <a className="btn" href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </p>
            </div>
            <ParticlePortrait src="/portrait/portrait-balanced.webp" focus={FACE} color={TINT} className="hero-portrait" alt={profile.name} />
          </div>
          <div className="wrap facts">
            <div>
              <strong>{profile.years}</strong>
              <span>years building web apps</span>
            </div>
            <div>
              <strong>Front to back</strong>
              <span>Next.js and React on top of NestJS and PostgreSQL</span>
            </div>
            <div>
              <strong>Arabic and English</strong>
              <span>right-to-left interfaces in production</span>
            </div>
          </div>
        </section>

        <section id="work" className="band">
          <div className="wrap">
            <h2>Selected work</h2>
            <p className="section-lede">
              Most of my work lives in private or company repositories. For those, each project below shows screenshots and what I built.
            </p>
            {featured.map((p, i) => (
              <ProjectSection key={p.slug} p={p} index={i} />
            ))}
          </div>
        </section>

        <section id="open-source" className="band tinted">
          <div className="wrap">
            <h2>Open source</h2>
            <div className="os-grid">
              {openSource.map((p) => (
                <OpenSourceCard key={p.slug} p={p} />
              ))}
            </div>

            <h3 className="sub">More projects</h3>
            <ul className="more">
              {more.map((m) => (
                <li key={m.name}>
                  <strong>
                    {m.href ? (
                      <a href={m.href} target="_blank" rel="noreferrer">
                        {m.name} ↗
                      </a>
                    ) : (
                      m.name
                    )}
                  </strong>
                  <span>{m.what}</span>
                  <em>{m.context}</em>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="band">
          <div className="wrap two-col">
            <div>
              <h2>Experience</h2>
              <ol className="timeline">
                {experience.map((e) => (
                  <li key={e.company}>
                    <div className="when">{e.period}</div>
                    <div>
                      <h3>
                        {e.role} <span>at {e.company}</span>
                      </h3>
                      <ul>
                        {e.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
                <li>
                  <div className="when">{education.period}</div>
                  <div>
                    <h3>{education.degree}</h3>
                    <p className="muted">{education.school}</p>
                  </div>
                </li>
              </ol>
            </div>
            <div>
              <h2>Skills</h2>
              <div className="skills">
                {skills.map((g) => (
                  <div key={g.group}>
                    <h3>{g.group}</h3>
                    <ul className="chips">
                      {g.items.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="muted langs">Arabic (native) · English (professional working proficiency)</p>
            </div>
          </div>
        </section>

        <section id="contact" className="hero contact">
          <div className="wrap">
            <h2>Let&apos;s work together</h2>
            <p className="lede">
              I&apos;m open to full-stack and frontend roles, remote or on-site, and I&apos;m open to relocate. The fastest way to reach me is email.
            </p>
            <p className="contact-email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p className="actions">
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js and TypeScript, served from GitHub Pages.</span>
        </div>
      </footer>
    </>
  );
}
