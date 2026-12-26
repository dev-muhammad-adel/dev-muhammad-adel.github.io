import type { Access, Project } from "@/data/projects";
import { Shot } from "./Shot";
import { asset } from "@/lib";

const accessLabel: Record<Access, string> = {
  "open-source": "Open source",
  private: "Private code",
  company: "Company project",
};

const accessNote: Record<Access, string> = {
  "open-source": "",
  private: "The code is private, so this page shows screenshots and what I built.",
  company: "Built for a client or employer. The code is not public, so this page shows screenshots and my part of the work.",
};

export function ProjectSection({ p, index }: { p: Project; index: number }) {
  return (
    <article id={p.slug} className="project">
      <header className="project-head">
        <div>
          <h3>{p.name}</h3>
          <p className="tagline">{p.tagline}</p>
        </div>
        <ul className="badges">
          <li className={`badge badge-${p.access}`}>{accessLabel[p.access]}</li>
          {p.status && <li className="badge badge-status">{p.status}</li>}
          {p.context && <li className="badge">{p.context}</li>}
          {p.period && <li className="badge">{p.period}</li>}
        </ul>
      </header>

      {p.shotsNote && <p className="note shots-note">{p.shotsNote}</p>}
      {p.shots.length > 0 && p.shots.every((s) => s.kind === "strip") ? (
        <div className="strips">
          {p.shots.map((s) => (
            <figure key={s.label} className="strip">
              <div className="strip-scroll" tabIndex={0} role="region" aria-label={s.label}>
                {s.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={asset(s.src)} alt={s.label} loading="lazy" width={2008} height={60} />
                ) : (
                  <Shot shot={s} tint={p.tint} />
                )}
              </div>
              <figcaption>{s.label}</figcaption>
            </figure>
          ))}
        </div>
      ) : p.shots.length > 0 && (
        <div className={`gallery ${index % 2 ? "alt" : ""}`} role="region" aria-label={`${p.name} screenshots`} tabIndex={0}>
          {p.shots.map((s) => (
            <Shot key={s.label} shot={s} tint={p.tint} />
          ))}
        </div>
      )}

      <div className="project-body">
        <div>
          <p className="summary">{p.summary}</p>
          {p.shots.length === 0 && p.access !== "open-source" ? (
            <p className="note">Built for a client. The code and the screens are not public, so this is a description of my part of the work.</p>
          ) : (
            accessNote[p.access] && <p className="note">{accessNote[p.access]}</p>
          )}
          {p.links.length > 0 && (
            <p className="links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} ↗
                </a>
              ))}
            </p>
          )}
        </div>
        <div>
          {p.highlights.length > 0 && (
            <>
              <h4>What I built</h4>
              <ul className="highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </>
          )}
          <ul className="chips" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function OpenSourceCard({ p }: { p: Project }) {
  return (
    <article id={p.slug} className="os-card">
      <h3>{p.name}</h3>
      <p className="tagline">{p.tagline}</p>
      <p>{p.summary}</p>
      {p.highlights.length > 0 && (
        <ul className="highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="chips" aria-label="Tech stack">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="links">
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label} ↗
          </a>
        ))}
      </p>
    </article>
  );
}
