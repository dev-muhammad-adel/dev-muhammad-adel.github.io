import type { Shot as ShotT } from "@/data/projects";
import { asset } from "@/lib";
import { imageSize } from "@/image-size";

type Props = { shot: ShotT; tint: [string, string] };

/** A device frame. Shows the screenshot when `src` is set, otherwise a tinted placeholder. */
export function Shot({ shot, tint }: Props) {
  const size = shot.src ? imageSize(shot.src) : {};
  const style = {
    "--t1": tint[0],
    "--t2": tint[1],
    ...(size.width && size.height ? { "--ar": size.width / size.height } : {}),
  } as React.CSSProperties;
  return (
    <figure className={`shot shot-${shot.kind}${shot.src ? " has-img" : ""}`} style={style}>
      <div className="frame">
        {shot.kind === "browser" && (
          <div className="chrome" aria-hidden>
            <i /><i /><i />
          </div>
        )}
        {shot.kind === "phone" && <div className="notch" aria-hidden />}
        <div className="screen">
          {shot.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(shot.src)} alt={shot.label} loading="lazy" {...size} />
          ) : (
            <Placeholder kind={shot.kind} />
          )}
        </div>
      </div>
      <figcaption>{shot.label}</figcaption>
    </figure>
  );
}

function Placeholder({ kind }: { kind: ShotT["kind"] }) {
  if (kind === "strip") {
    return (
      <div className="ph ph-strip" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={i === 3 || i === 7 ? "wide" : ""} />
        ))}
      </div>
    );
  }
  if (kind === "phone") {
    return (
      <div className="ph ph-phone" aria-hidden>
        <b className="bar" />
        <b className="hero" />
        <b className="row" />
        <b className="row" />
        <b className="row short" />
        <b className="cta" />
      </div>
    );
  }
  return (
    <div className="ph ph-browser" aria-hidden>
      <b className="nav" />
      <div className="cols">
        <b className="side" />
        <div className="main">
          <b className="hero" />
          <div className="cards">
            <b />
            <b />
            <b />
          </div>
        </div>
      </div>
    </div>
  );
}
