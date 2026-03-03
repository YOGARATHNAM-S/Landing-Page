"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: 0 | 1 | 2 | 3 | 4;
}

export default function Reveal({ children, className = "", delay = 0 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const delayClass = delay > 0 ? `reveal-delay-${delay}` : "";
        if (delayClass) el.classList.add(delayClass);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        el.classList.add("visible");
                        observer.unobserve(el); // animate once only
                    }
                });
            },
            { threshold: 0.15 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <div ref={ref} className={`reveal ${className}`}>
            {children}
        </div>
    );
}
