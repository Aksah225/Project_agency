"use client";

import { motion } from "framer-motion";

const testimonials = [
  { name: "Lara Acosta", role: "Founder, Literally Academy", text: "I wouldn’t have even started my LinkedIn and YouTube journey if it wasn’t for Unchained." },
  { name: "Jasmin Alić", role: "300K+ followers on LinkedIn", text: "Month one: 6M views. They understood my style and voice." },
  { name: "Yasir Khan", role: "Speaking Coach", text: "Our first video got 80k views, transforming my channel." },
  { name: "Luke Matthews", role: "Founder @ AI WRITING made EASY", text: "Diwas delivers elite videos without hand-holding." }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="p-6 border rounded-lg shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <p className="text-gray-800 mb-4">"{t.text}"</p>
              <h4 className="font-semibold">{t.name}</h4>
              <p className="text-gray-500">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
