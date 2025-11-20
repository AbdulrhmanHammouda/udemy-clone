import React from "react";
import { CARDS } from "../data/data";

export default function CardCarousel() {
  return (
    <section className="cards ud-container">
      <div className="cards-left">
        <h2>Learn essential career and life skills</h2>
        <p className="muted">
          Udemy helps you build in-demand skills fast and advance your career.
        </p>
      </div>

      <div className="cards-row">
        {CARDS.map((card) => (
          <div key={card.id} className="card">
            <img className="card-img" src={card.image} alt={card.title} />
            <div className="card-body">
              <div className="meta">{card.meta}</div>
              <div className="card-title">{card.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
