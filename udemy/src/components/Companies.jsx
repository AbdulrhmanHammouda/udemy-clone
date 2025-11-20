import React from "react";
import { COMPANIES } from "../data/data";

export default function Companies() {
  return (
    <section className="companies ud-container">
      <p className="trusted-text">
        Trusted by over 17,000 companies and millions of learners
      </p>

      <div className="company-logos">
        {COMPANIES.map((c) => (
          <img key={c.id} src={c.img} alt={c.id} className="company-logo" />
        ))}
      </div>
    </section>
  );
}
