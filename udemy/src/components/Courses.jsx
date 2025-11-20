import React from "react";
import { COURSES } from "../data/data";

export default function Courses() {
  return (
    <section className="courses ud-container">
      <h3>Skills to transform your career and life</h3>

      <div className="course-grid">
        {COURSES.map((c) => (
          <article key={c.id} className="course-card">
            <img className="course-thumb" src={c.image} alt={c.title} />

            <div className="course-info">
              <div className="course-title">{c.title}</div>
              <div className="course-meta">
                {c.author} • {c.rating} • {c.badge}
              </div>
              <div className="course-price">{c.price}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
