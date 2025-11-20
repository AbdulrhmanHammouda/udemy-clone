import React from "react";
import { HERO } from "../data/data";

export default function Hero() {
  return (
    <section className="hero ud-container">
      <div className="hero-left">
        <h1>{HERO.title}</h1>
        <p className="muted">{HERO.subtitle}</p>
        <button className="primary">{HERO.cta}</button>
      </div>

      <div className="hero-right">
        <img src={HERO.heroImage} alt="hero" />
      </div>
    </section>
  );
}
