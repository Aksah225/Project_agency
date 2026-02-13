"use client";

import { motion } from "framer-motion";

const services = [
  { title: "YouTube Videos", desc: "Engaging videos for longer watch time and subscribers." },
  { title: "Short Form Videos", desc: "Reels, TikToks, LinkedIn & YouTube Shorts." },
  { title: "Podcast Editing", desc: "Clear sound, engaging flow, loyal audience." },
  { title: "Ad Creatives & VSLs", desc: "High-converting attention-grabbing creatives." },
  { title: "Explainers", desc: "Complex features into compelling stories." },
  { title: "LinkedIn Videos", desc: "One interview → 12 punchy videos for authority & leads." }
];

export default function Services() {
  return (
    <section className="py-20 px-6 bg-gray-100">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white rounded-xl shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
