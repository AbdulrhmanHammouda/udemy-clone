import React from "react";
import "./styles.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import CardCarousel from "./components/CardCarousel";
import PromoDark from "./components/PromoDark";
import Courses from "./components/Courses";
import Companies from "./components/Companies";

export default function App() {
  return (
    <div>
      <Header />
      <Hero />
      <CardCarousel />
      <PromoDark />
      <Courses />
      <Companies />
    </div>
  );
}
