import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Capabilities from "./components/Capabilities";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";


export default function App() {
return (
<div className="min-h-screen bg-[#0b0d10] text-white font-sans">
<Hero />
<About />
<Capabilities />
<Highlights />
<Contact />
</div>
);
}