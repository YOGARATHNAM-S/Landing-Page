"use client";

import Reveal from "./Reveal";

const phrases = [
    "COLD-PRESSED PERFECTION",
    "ZERO PRESERVATIVES",
    "CRAFTED BY HAND",
    "PURE & NATURAL",
];

export default function MarqueeSection() {
    return (
        <section className="relative py-12 bg-brand-black overflow-hidden border-y border-brand-red/10">
            {/* Marquee track */}
            <div className="flex gap-0 animate-marquee whitespace-nowrap" style={{ animation: "marquee 20s linear infinite" }}>
                {[...phrases, ...phrases, ...phrases, ...phrases].map((phrase, i) => (
                    <span
                        key={i}
                        className="inline-flex items-center gap-6 px-8 font-outfit font-black text-sm tracking-widest upper"
                    >
                        <span className={i % 2 === 0 ? "text-white/20" : "gradient-text"}>
                            {phrase}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-brand-red/40 flex-shrink-0" />
                    </span>
                ))}
            </div>

            <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
}
