"use client";

export default function Footer() {
    return (
        <footer className="relative bg-[#030303] border-t border-white/5 py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-red to-brand-coral flex items-center justify-center">
                                <span className="text-white font-black text-sm font-outfit">K</span>
                            </div>
                            <span className="font-outfit font-bold text-white tracking-wide text-lg">
                                KULUKI<span className="text-brand-red">.</span>
                            </span>
                        </div>
                        <p className="text-white/30 text-sm font-inter font-light leading-relaxed max-w-xs">
                            Premium cold-pressed strawberry sarbath. Crafted with love.
                            Served with pride. Made in Tamil Nadu.
                        </p>
                        <div className="flex items-center gap-4 mt-6">
                            {["Instagram", "Twitter", "YouTube"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    id={`footer-${social.toLowerCase()}`}
                                    className="text-xs font-outfit font-semibold text-white/20 hover:text-brand-coral tracking-wider transition-colors duration-300"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-xs font-outfit font-bold tracking-widest text-brand-red uppercase mb-6">
                            Product
                        </h4>
                        <ul className="space-y-3">
                            {["Our Story", "Ingredients", "Process", "Sustainability"].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-sm text-white/30 hover:text-white font-inter transition-colors duration-300"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-outfit font-bold tracking-widest text-brand-red uppercase mb-6">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {["About", "Careers", "Press", "Contact"].map((item) => (
                                <li key={item}>
                                    <a
                                        href="#"
                                        className="text-sm text-white/30 hover:text-white font-inter transition-colors duration-300"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="line-accent mb-8" />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/20 font-inter">
                        © 2026 Kuluki Sarbath. All rights reserved.
                    </p>
                    <p className="text-xs text-white/20 font-inter">
                        Made with{" "}
                        <span className="text-brand-red">♥</span>{" "}
                        in Tamil Nadu, India
                    </p>
                    <div className="flex gap-4">
                        {["Privacy", "Terms", "Cookies"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-xs text-white/20 hover:text-white/50 font-inter transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
