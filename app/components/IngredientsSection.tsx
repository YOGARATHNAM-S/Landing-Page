"use client";

import Reveal from "./Reveal";

const ingredients = [
    {
        name: "Fresh Strawberries",
        origin: "Ooty Highlands, Tamil Nadu",
        detail: "Sun-kissed, hand-picked at dawn",
        pct: 85,
    },
    {
        name: "Rose Syrup",
        origin: "Persian Tradition",
        detail: "Crafted from Damask roses",
        pct: 8,
    },
    {
        name: "Lime Juice",
        origin: "Kerala Coastal Groves",
        detail: "Cold-squeezed within 24hrs",
        pct: 5,
    },
    {
        name: "Pink Himalayan Salt",
        origin: "Khewra Salt Mines",
        detail: "A pinch for perfect balance",
        pct: 2,
    },
];

export default function IngredientsSection() {
    return (
        <section
            id="ingredients"
            className="relative w-full py-32 lg:py-48 bg-[#030303] overflow-hidden"
        >
            {/* Decorative blobs */}
            <div
                className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-10 pointer-events-none"
                style={{
                    background: "radial-gradient(circle, #FF6B9D, transparent 70%)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <div className="mb-20">
                    <Reveal>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-px w-12 bg-brand-coral" />
                            <span className="text-xs font-outfit font-semibold tracking-widest3 text-brand-coral uppercase">
                                Ingredients
                            </span>
                        </div>
                    </Reveal>
                    <Reveal delay={1}>
                        <h2 className="font-outfit font-black text-white text-[clamp(2rem,5vw,5rem)] leading-none">
                            No Preservatives.
                            <br />
                            <span className="gradient-text">Only Nature.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={2}>
                        <p className="text-white/40 font-inter text-lg font-light mt-6 max-w-lg leading-relaxed">
                            Every ingredient is traceable, natural, and chosen with obsessive care.
                        </p>
                    </Reveal>
                </div>

                {/* Ingredients list */}
                <div className="space-y-4">
                    {ingredients.map((item, i) => (
                        <Reveal key={item.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
                            <div
                                id={`ingredient-${i}`}
                                className="group relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 p-6 lg:p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-brand-coral/30 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
                            >
                                {/* Background progress */}
                                <div
                                    className="absolute inset-y-0 left-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500 rounded-2xl"
                                    style={{
                                        width: `${item.pct}%`,
                                        background: "linear-gradient(90deg, #FF1744, #FF6B9D)",
                                    }}
                                />

                                {/* Percentage */}
                                <span className="relative font-outfit font-black text-5xl text-white/10 group-hover:text-white/20 transition-colors duration-500 min-w-[80px]">
                                    {item.pct}%
                                </span>

                                {/* Name & Origin */}
                                <div className="relative flex-1">
                                    <h3 className="font-outfit font-bold text-white text-xl lg:text-2xl">
                                        {item.name}
                                    </h3>
                                    <p className="text-brand-coral text-xs font-outfit font-semibold tracking-widest uppercase mt-1">
                                        {item.origin}
                                    </p>
                                </div>

                                {/* Detail */}
                                <p className="relative text-white/40 text-sm font-inter font-light max-w-xs leading-relaxed">
                                    {item.detail}
                                </p>

                                {/* Hover arrow */}
                                <div className="relative text-brand-red opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xl">
                                    →
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
