"use client";

import Reveal from "./Reveal";

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-black"
        >
            {/* Background radial glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(255,23,68,0.35) 0%, rgba(255,107,157,0.15) 40%, transparent 70%)",
                    }}
                />
            </div>

            {/* Ambient lines */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute border-l border-white/10"
                        style={{ left: `${(i + 1) * 12.5}%`, top: 0, bottom: 0 }}
                    />
                ))}
            </div>

            {/* Hero content */}
            <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24">
                {/* Badge */}
                <Reveal>
                    <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-brand-red/20 bg-brand-red/5 backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                        <span className="text-xs font-outfit font-semibold tracking-widest text-brand-coral uppercase">
                            Premium Craft Juice
                        </span>
                    </div>
                </Reveal>

                {/* Main headline */}
                <Reveal delay={1}>
                    <h1 className="font-outfit font-black text-white leading-none mb-4">
                        <span className="block text-[clamp(3rem,10vw,8rem)] tracking-tight">KULUKI</span>
                        <span className="block text-[clamp(1.5rem,4vw,3.5rem)] tracking-widest2 gradient-text mt-2">
                            SARBATH
                        </span>
                    </h1>
                </Reveal>

                {/* Tagline */}
                <Reveal delay={2}>
                    <p className="text-[clamp(0.9rem,2vw,1.25rem)] text-white/50 font-inter font-light tracking-wide max-w-md mt-6 leading-relaxed">
                        Liquid luxury, crafted in small batches.
                        <br />
                        Cold-pressed. 100% natural. Zero preservatives.
                    </p>
                </Reveal>

                {/* CTA Buttons */}
                <Reveal delay={3}>
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
                        <a
                            href="#cta"
                            id="hero-cta-primary"
                            className="cta-btn px-8 py-4 rounded-full text-sm font-outfit font-bold tracking-widest"
                        >
                            Experience It
                        </a>
                        <a
                            href="#story"
                            id="hero-cta-secondary"
                            className="px-8 py-4 rounded-full text-sm font-outfit font-semibold tracking-widest text-white/70 border border-white/10 hover:border-brand-red/40 hover:text-white transition-all duration-300"
                        >
                            Our Story
                        </a>
                    </div>
                </Reveal>

                {/* Scroll indicator */}
                <Reveal delay={4}>
                    <div className="flex flex-col items-center gap-2 mt-16">
                        <span className="text-xs text-white/30 font-outfit tracking-widest uppercase">Scroll</span>
                        <div className="w-px h-16 bg-gradient-to-b from-brand-red/60 to-transparent relative">
                            <div
                                className="absolute top-0 left-0 right-0 h-6 bg-brand-red/80 rounded-full"
                                style={{ animation: "scrollDot 1.8s ease-in-out infinite" }}
                            />
                            <style>{`
                @keyframes scrollDot {
                  0% { top: 0; opacity: 1; }
                  100% { top: 100%; opacity: 0; }
                }
              `}</style>
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-black to-transparent pointer-events-none" />
        </section>
    );
}
