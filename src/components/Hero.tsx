"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon, KaggleIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-copy"
        >
          <p className="label">01 / Introduction</p>
          <h1 className="display">
            I BUILD WHAT&apos;S <span className="accent">NEXT.</span>
          </h1>
          <p className="serif">Not just what works.</p>
          <p className="lead">
            AI/ML Engineer in the making. Full Stack Developer by practice. Product thinker by curiosity.
          </p>
          <div className="row">
            <a href="#work" className="btn btn-primary">Explore my work <ArrowRight size={16} /></a>
            <a href="#contact" className="btn btn-ghost">Let&apos;s connect <Mail size={16} /></a>
          </div>
          <div className="row socials">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <a href={site.links.kaggle} target="_blank" rel="noopener noreferrer" aria-label="Kaggle"><KaggleIcon /></a>
            <span className="sep" />
            <span className="label"><MapPin size={13} /> {site.location}</span>
          </div>
        </motion.div>

        <div className="hero-visual" aria-hidden={false}>
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <Image
            src="/prerna.jpg"
            alt="Prerna Divakar in graduation cap and gown"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
            className="hero-photo"
          />
        </div>
      </div>
    </section>
  );
}