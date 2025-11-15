import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-20 pb-24 max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold leading-tight">
          VyomGarud – Aerospace Innovation
        </h1>

        <p className="text-white/70 max-w-xl mt-4">
          Advanced drone systems built with precision, performance and reliability.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Explore More
        </motion.button>
      </motion.div>
    </section>
  );
}
