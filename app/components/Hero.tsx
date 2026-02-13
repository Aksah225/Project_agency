"use client";

import { motion } from "framer-motion";
import "../../assets/css/styles.css"; // <- single CSS import
import { titleMotion, textMotion, buttonMotion } from "./HeroMotion";

export default function Hero() {
  return (
    <section className="heroSection">
      <motion.h1 className="heroTitle" {...titleMotion}>
        Really cool videos, edited and delivered in 48 hours
      </motion.h1>

      <motion.p className="heroText" {...textMotion}>
        Affordable, fast, human powered video edits. Real editors, no AI fillers, always on time.
      </motion.p>

      <motion.button className="heroButton" {...buttonMotion}>
        Get Started
      </motion.button>
    </section>
  );
}
