import { Download } from "lucide-react";
import { site } from "@/data/site";

const nav = [
  ["Home", "#home"],
  ["Work", "#work"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">✦</span> PRERNA DIVAKAR
        </a>
        <nav aria-label="Main" className="nav-links">
          {nav.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="btn btn-ghost btn-sm" href={site.resume} download>
          Resume <Download size={14} />
        </a>
      </div>
    </header>
  );
}