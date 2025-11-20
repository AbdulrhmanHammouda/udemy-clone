import React from "react";
import { PROMO } from "../data/data";

export default function PromoDark() {
  return (
    <section className="promo-dark ud-container">
      <div className="promo-left">
        <h2>{PROMO.title}</h2>

        <ul>
          {PROMO.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>

        <button className="secondary">Learn more</button>

        <div className="small-muted">Starting at £204.00/month</div>
      </div>

      <div className="promo-right">
        <img src={PROMO.image} alt="promo" />
      </div>
    </section>
  );
}
