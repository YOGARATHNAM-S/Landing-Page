"use client";

import Reveal from "./Reveal";

const stats = [
    { value: "121", unit: "frames", label: "Cinematic Animation" },
    { value: "100%", unit: "", label: "Cold-Pressed Fruits" },
    { value: "0", unit: "g", label: "Preservatives" },
    { value: "∞", unit: "", label: "Passion & Craft" },
];

export default function StorySection() {
    return (
        <section
            id="story"
            className="relative w-full py-32 lg:py-48 bg-brand-black overflow-hidden"
        >
            {/* Background texture */}
            <div className="absolute inset-0 pointer-events-none opacity-5">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 60px,
              rgba(255,23,68,0.15) 60px,
              rgba(255,23,68,0.15) 61px
            )`,
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Section label */}
                <Reveal>
                    <div className="flex items-center gap-4 mb-16">
                        <div className="h-px w-12 bg-brand-red" />
                        <span className="text-xs font-outfit font-semibold tracking-widest3 text-brand-red uppercase">
                            Our Story
                        </span>
                    </div>
                </Reveal>

                {/* Main content */}
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Left — large text */}
                    <div>
                        <Reveal>
                            <h2 className="font-outfit font-black text-white leading-none text-[clamp(2.5rem,5vw,5rem)]">
                                Crafted in
                                <br />
                                <span className="gradient-text">Small Batches.</span>
                            </h2>
                        </Reveal>
                        <Reveal delay={1}>
                            <p className="text-white/50 font-inter text-lg font-light leading-relaxed mt-8 max-w-md">
                                Every bottle of Kuluki Sarbath is an obsession — hand-selected
                                strawberries, pressed at peak ripeness, bottled the same day.
                                No shortcuts. No compromises. Just pure, liquid craft.
                            </p>
                        </Reveal>
                        <Reveal delay={2}>
                            <p className="text-white/30 font-inter text-base font-light leading-relaxed mt-4 max-w-md">
                                Born from the streets of Chennai. Elevated to a global stage.
                                This is not just a juice — it's a statement.
                            </p>
                        </Reveal>
                    </div>

                    {/* Right — stats grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat, i) => (
                            <Reveal key={stat.label} delay={(i % 4) as 0 | 1 | 2 | 3}>
                                <div className="feature-card p-6 lg:p-8">
                                    <div className="counter-number text-5xl lg:text-6xl font-black font-outfit leading-none mb-1">
                                        {stat.value}
                                        <span className="text-2xl text-brand-coral">{stat.unit}</span>
                                    </div>
                                    <p className="text-white/40 text-xs font-outfit tracking-widest uppercase mt-3">
                                        {stat.label}
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
