import React from "react";
import { motion } from "framer-motion";


export default function Highlights() {
const list = [
"MIL-STD tested reliability",
"Edge AI real-time decisions",
"Secure redundant communications",
];


return (
<section className="py-12 border-t border-white/5 max-w-7xl mx-auto px-6">
<h3 className="text-2xl font-semibold">Why VyomGarud</h3>
<div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
{list.map((h, i) => (
<motion.div
key={i}
initial={{ opacity: 0, y: 6 }}
animate={{ opacity: 1, y: 0 }}
className="p-4 rounded-lg bg-[#0c0d10] border border-white/10 text-center text-sm"
>
{h}
</motion.div>
))}
</div>
</section>
);
}