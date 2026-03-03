"use client";

import Reveal from "./Reveal";

const features = [
    {
        id: "cold-pressed",
        icon: "❄️",
        tag: "Process",
        title: "Cold-Pressed",
        desc: "Zero heat. Maximum nutrients. Our hydraulic press extracts every drop of goodness at 4°C to lock in live enzymes and natural flavors.",
        accent: "#FF1744",
    },
    {
        id: "no-preservatives",
        icon: "🌿",
        tag: "Purity",
        title: "No Preservatives",
        desc: "What you taste is exactly what nature intended. No artificial colors, no added sugars, no chemical preservatives — ever.",
        accent: "#FF6B9D",
    },
    {
        id: "small-batch",
        icon: "🍓",
        tag: "Heritage",
        title: "Small Batch Craft",
        desc: "Limited production. Immense care. Each batch is made to order, ensuring every bottle reaches you at peak freshness.",
        accent: "#FF1744",
    },
    {
        id: "premium-taste",
        icon: "✨",
        tag: "Experience",
        title: "Premium Taste",
        desc: "A symphony of sweet and tart. The authentic sarbath experience, elevated for the modern palate with zero compromise.",
        accent: "#FF6B9D",
    },
];

export default function CraftSection() {
    return (
        <section id="craft" className="relative w-full py-32 lg:py-48 bg-brand-black overflow-hidden">
            {/* Section glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-brand-red/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <div className="text-center mb-20">
                    <Reveal>
                        <div className="flex items-center justify-center gap-4 mb-6">
                            <div className="h-px w-12 bg-brand-red" />
                            <span className="text-xs font-outfit font-semibold tracking-widest3 text-brand-red uppercase">
                                The Craft
                            </span>
                            <div className="h-px w-12 bg-brand-red" />
                        </div>
                    </Reveal>
                    <Reveal delay={1}>
                        <h2 className="font-outfit font-black text-white text-[clamp(2rem,5vw,5rem)] leading-none">
                            100% Cold-Pressed.
                            <br />
                            <span className="gradient-text">Nothing Less.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={2}>
                        <p className="text-white/40 font-inter text-lg font-light mt-6 max-w-xl mx-auto leading-relaxed">
                            Every claim we make is a promise we keep. Transparency in every bottle.
                        </p>
                    </Reveal>
                </div>

                {/* Feature grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((f, i) => (
                        <Reveal key={f.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
                            <div
                                id={`feature-${f.id}`}
                                className="feature-card p-8 flex flex-col gap-5 h-full group cursor-default"
                            >
                                {/* Icon */}
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                                    style={{ background: `${f.accent}15` }}
                                >
                                    {f.icon}
                                </div>

                                {/* Tag */}
                                <span
                                    className="text-xs font-outfit font-bold tracking-widest uppercase"
                                    style={{ color: f.accent }}
                                >
                                    {f.tag}
                                </span>

                                {/* Title */}
                                <h3 className="text-xl font-outfit font-bold text-white group-hover:gradient-text transition-all duration-300">
                                    {f.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-white/40 font-inter font-light leading-relaxed">
                                    {f.desc}
                                </p>

                                {/* Bottom accent line */}
                                <div
                                    className="mt-auto h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                                    style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
                                />
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Bottom glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-brand-coral/30 to-transparent" />
        </section>
    );
}
