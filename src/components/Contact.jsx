import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <footer
      id="contact"
      className="py-16 border-t border-white/5 max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h4 className="text-xl font-semibold">Get in touch</h4>
          <p className="mt-3 text-white/70 max-w-md">
            For partnerships, procurement inquiries, or specifications, contact our team.
          </p>
          <div className="mt-6 text-sm text-white/60">
            <div>
              Sales:{" "}
              <span className="text-white">sales@vyomgarud.example</span>
            </div>
            <div className="mt-2">
              Office: <span className="text-white">+91 98765 43210</span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT FORM SECTION */}
        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="p-6 bg-[#0f1113] border border-white/10 rounded-2xl shadow-lg space-y-4"
        >
          <h4 className="text-lg font-semibold">Send a Message</h4>

          <div className="space-y-2">
            <label className="block text-sm text-white/70">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm text-white/70">Email</label>
            <input
              type="email"
              placeholder="name@example.com"
              className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm text-white/70">Message</label>
            <textarea
              placeholder="Write your message..."
              rows={4}
              className="w-full px-4 py-2 rounded-lg bg-black/40 border border-white/10 text-white outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-medium"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </footer>
  );
}
