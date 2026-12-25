"use client";
import { useState } from "react";
import { Brain, Code2, Database, Bot } from "lucide-react";
import { domains } from "@/data/site";

const icons: Record<string, React.ReactNode> = {
  brain: <Brain />, code: <Code2 />, database: <Database />, bot: <Bot />,
};

export default function Capabilities() {
  const [active, setActive] = useState(domains[0].id);
  const current = domains.find((d) => d.id === active)!;

  return (
    <section id="skills" className="section alt">
      <div className="container">
        <p className="label">02 / Capability universe</p>
        <h2 className="h2">THE THINGS I BRING TO <span className="accent">THE TABLE.</span></h2>

        <div className="cap-grid">
          <div className="cap-list" role="tablist" aria-label="Capability domains">
            {domains.map((d) => (
              <button
                key={d.id}
                role="tab"
                aria-selected={d.id === active}
                className={`cap-item ${d.id === active ? "on" : ""}`}
                onClick={() => setActive(d.id)}
              >
                <span className="cap-icon">{icons[d.icon]}</span>
                <span>{d.title}</span>
              </button>
            ))}
          </div>

          <div className="cap-panel" role="tabpanel" key={current.id}>
            <p className="lead">{current.summary}</p>
            <div className="chips">
              {current.tech.map((t) => (
                <span key={t.name} className={`chip lvl-${t.level.replace(/[^a-z]/gi, "").toLowerCase()}`}>
                  {t.name}<small>{t.level}</small>
                </span>
              ))}
            </div>
            <p className="label" style={{ marginTop: 28 }}>Related projects</p>
            <ul className="plain">
              {current.projects.map((p) => <li key={p}>→ {p}</li>)}
            </ul>
            <p className="note">
              Professional = used in my current job · Project-built = used in my own projects · Exploring = learning
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}