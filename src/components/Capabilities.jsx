import React from "react";
import { motion } from "framer-motion";


export default function Capabilities() {
const cardData = [
{
title: "Autonomous ISR",
desc: "High-end autonomous ISR with edge AI and persistent loitering.",
},
{
title: "Tactical VTOL",
desc: "Rugged VTOL drones optimized for rapid deployment.",
},
{
title: "Secure Comms",
desc: "Encrypted, low-latency datalinks for contested environments.",
},
{
title: "Mission Autonomy Suite",
desc: "Autonomous path planning & GPS-denied navigation.",
},
];


return (
<section id="capabilities" className="py-12 max-w-7xl mx-auto px-6">
<h3 className="text-2xl font-semibold mb-6">Capabilities & Products</h3>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
{cardData.map((c, i) => (
<motion.div
key={i}
whileHover={{ translateY: -6 }}
className="rounded-xl bg-[#0f1113] border border-white/10 p-6"
>
<h4 className="font-semibold text-lg">{c.title}</h4>
<p className="mt-2 text-sm text-white/60">{c.desc}</p>
<a href="#contact" className="text-[#ff7b00] text-sm font-semibold block mt-4">
Request spec →
</a>
</motion.div>
))}
</div>
</section>
);
}