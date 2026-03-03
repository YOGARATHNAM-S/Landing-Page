"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { label: "Story", href: "#story" },
    { label: "Craft", href: "#craft" },
    { label: "Ingredients", href: "#ingredients" },
    { label: "Order", href: "#cta" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            id="navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-brand-black/90 backdrop-blur-xl border-b border-white/5"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group" id="nav-logo">
                    <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-red to-brand-coral glow-red flex items-center justify-center">
                            <span className="text-white font-black text-sm font-outfit">K</span>
                        </div>
                    </div>
                    <span className="font-outfit font-bold text-white tracking-wide text-lg">
                        KULUKI
                        <span className="text-brand-red">.</span>
                    </span>
                </Link>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            id={`nav-${link.label.toLowerCase()}`}
                            className="text-xs tracking-widest text-white/60 hover:text-white font-medium uppercase transition-colors duration-300 font-outfit"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <a
                    href="#cta"
                    id="nav-cta"
                    className="cta-btn px-5 py-2.5 rounded-full text-xs font-bold font-outfit tracking-widest"
                >
                    Order Now
                </a>
            </div>
        </nav>
    );
}
