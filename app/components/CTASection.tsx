"use client";

import Reveal from "./Reveal";

export default function CTASection() {
    return (
        <section
            id="cta"
            className="relative w-full py-40 lg:py-56 bg-brand-black overflow-hidden"
        >
            {/* Dramatic background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-15"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(255,23,68,0.5) 0%, rgba(255,107,157,0.2) 40%, transparent 70%)",
                    }}
                />
            </div>

            {/* Grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#FF1744 1px, transparent 1px), linear-gradient(90deg, #FF1744 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
                {/* Badge */}
                <Reveal>
                    <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-brand-coral/30 bg-brand-coral/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-coral animate-pulse" />
                        <span className="text-xs font-outfit font-semibold tracking-widest text-brand-coral uppercase">
                            Limited Release
                        </span>
                    </div>
                </Reveal>

                {/* Main headline */}
                <Reveal delay={1}>
                    <h2 className="font-outfit font-black text-white leading-none text-[clamp(2.5rem,8vw,7rem)] mb-4">
                        Taste the
                        <br />
                        <span className="gradient-text text-glow">Difference.</span>
                    </h2>
                </Reveal>

                {/* Sub copy */}
                <Reveal delay={2}>
                    <p className="text-white/40 font-inter text-lg font-light leading-relaxed max-w-xl mx-auto mt-6 mb-12">
                        Join thousands who've made the switch to real, unprocessed,
                        soul-satisfying Kuluki Sarbath. Your first sip is waiting.
                    </p>
                </Reveal>

                {/* Email / CTA */}
                <Reveal delay={3}>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                        <input
                            id="cta-email"
                            type="email"
                            placeholder="Enter your email"
                            className="w-full sm:w-auto sm:flex-1 max-w-sm px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/30 font-inter text-sm focus:outline-none focus:border-brand-red/60 focus:bg-white/[0.08] transition-all duration-300"
                        />
                        <button
                            id="cta-submit"
                            type="button"
                            className="cta-btn w-full sm:w-auto px-8 py-4 rounded-full text-sm font-outfit font-bold tracking-widest whitespace-nowrap"
                        >
                            Order Now →
                        </button>
                    </div>
                </Reveal>

                {/* Trust badges */}
                <Reveal delay={4}>
                    <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
                        {[
                            "🚚 Free Delivery Above ₹499",
                            "🌿 100% Natural",
                            "❄️ Fresh Daily",
                            "⭐ 4.9/5 Rating",
                        ].map((badge) => (
                            <span
                                key={badge}
                                className="text-xs text-white/30 font-outfit tracking-wide"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
