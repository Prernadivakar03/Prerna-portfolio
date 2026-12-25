import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site";

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container">
        <p className="label">03 / Selected work</p>
        <h2 className="h2">SELECTED WORK / EXPERIMENTS IN ENGINEERING</h2>

        <div className="proj-list">
          {projects.map((p, i) => (
            <article key={p.title} className="proj">
              <span className="proj-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="proj-main">
                <p className="label">{p.category}</p>
                <h3 className="h3">{p.title}</h3>
                <p className="problem">{p.problem}</p>
                <p className="muted">{p.summary}</p>
                <div className="chips small">
                  {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
              <div className="proj-links">
                {p.live && (
                  <a className="btn btn-primary btn-sm" href={p.live} target="_blank" rel="noopener noreferrer">
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
                {p.github && (
                  <a className="btn btn-ghost btn-sm" href={p.github} target="_blank" rel="noopener noreferrer">
                    GitHub <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
