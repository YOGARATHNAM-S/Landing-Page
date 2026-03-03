"use client";

import { useEffect, useRef, useCallback } from "react";

const FRAME_COUNT = 121;
const FIRST_FRAME = 72;
// Total scroll distance for the animation. Must be >= viewport height to keep canvas sticky.
// 300vh gives a nice paced cinematic scroll through all 121 frames.
const SCROLL_MULTIPLIER = 20; // px per frame = 20 × 121 = 2420px total

function getFramePath(index: number): string {
    const num = FIRST_FRAME + index;
    return `/frames/${String(num).padStart(5, "0")}.png`;
}

export default function ScrollCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const framesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);
    const isLoadedRef = useRef(false);

    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = framesRef.current[index];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const dpr = window.devicePixelRatio || 1;
        const CW = canvas.width;   // physical pixels (dpr-scaled)
        const CH = canvas.height;

        // Logical pixel dimensions
        const W = CW / dpr;
        const H = CH / dpr;

        // ── Background ──────────────────────────────────────────────────────────────
        ctx.fillStyle = "#050505";
        ctx.fillRect(0, 0, CW, CH);

        // Pink glow behind product
        const cx = CW / 2;
        const cy = CH / 2;
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(CW, CH) * 0.5);
        glow.addColorStop(0, "rgba(255, 23, 68, 0.10)");
        glow.addColorStop(0.6, "rgba(255, 107, 157, 0.05)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, CW, CH);

        // ── Image: object-fit: cover (true cover logic) ──────────────────────────
        const iW = img.naturalWidth;
        const iH = img.naturalHeight;
        const imgAspect = iW / iH;
        const canvasAspect = W / H;

        let sx: number, sy: number, sw: number, sh: number; // source crop
        let dx: number, dy: number, dw: number, dh: number; // dest on canvas

        if (imgAspect > canvasAspect) {
            // Image wider → fit height, crop width
            sh = iH;
            sw = iH * canvasAspect;
            sx = (iW - sw) / 2;
            sy = 0;
        } else {
            // Image taller → fit width, crop height
            sw = iW;
            sh = iW / canvasAspect;
            sx = 0;
            sy = (iH - sh) / 2;
        }

        dx = 0;
        dy = 0;
        dw = W * dpr;
        dh = H * dpr;

        ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }, []);

    const handleScroll = useCallback(() => {
        if (!isLoadedRef.current || !containerRef.current) return;

        const container = containerRef.current;
        const scrollTop = window.scrollY - container.offsetTop;
        const maxScroll = container.offsetHeight - window.innerHeight;
        const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
        const frameIndex = Math.min(
            FRAME_COUNT - 1,
            Math.floor(scrollFraction * (FRAME_COUNT - 1))
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
        }
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(currentFrameRef.current));
    }, [drawFrame]);

    const resizeCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        drawFrame(currentFrameRef.current);
    }, [drawFrame]);

    useEffect(() => {
        // Preload all frames
        framesRef.current = new Array(FRAME_COUNT).fill(null).map((_, i) => {
            const img = new Image();
            img.src = getFramePath(i);
            return img;
        });

        framesRef.current[0].onload = () => {
            isLoadedRef.current = true;
            resizeCanvas();
            drawFrame(0);
        };

        framesRef.current.forEach((img, i) => {
            if (i === 0) return;
            img.onload = () => {
                if (currentFrameRef.current === i) drawFrame(i);
            };
        });

        resizeCanvas();

        let rafScrollId: number | null = null;
        const onScroll = () => {
            if (rafScrollId) cancelAnimationFrame(rafScrollId);
            rafScrollId = requestAnimationFrame(handleScroll);
        };

        let resizeTimer: ReturnType<typeof setTimeout>;
        const onResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resizeCanvas, 150);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            if (rafScrollId) cancelAnimationFrame(rafScrollId);
        };
    }, [handleScroll, resizeCanvas, drawFrame]);

    const totalHeight = FRAME_COUNT * SCROLL_MULTIPLIER;

    return (
        <div
            ref={containerRef}
            id="scroll-canvas-section"
            style={{ height: `${totalHeight}px` }}
            className="relative bg-brand-black"
        >
            {/* Sticky fullscreen canvas wrapper */}
            <div
                style={{
                    position: "sticky",
                    top: 0,
                    width: "100%",
                    height: "100vh",
                    overflow: "hidden",
                }}
            >
                <canvas
                    ref={canvasRef}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        display: "block",
                    }}
                    aria-label="Kuluki Sarbath product animation"
                />

                {/* Overlay: scroll hint at bottom */}
                <div
                    style={{
                        position: "absolute",
                        bottom: "2rem",
                        left: "50%",
                        transform: "translateX(-50%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.4rem",
                        pointerEvents: "none",
                    }}
                >
                    <p
                        style={{
                            fontSize: "0.65rem",
                            letterSpacing: "0.3em",
                            color: "rgba(255,255,255,0.4)",
                            fontFamily: "var(--font-outfit)",
                            textTransform: "uppercase",
                        }}
                    >
                        Scroll to reveal
                    </p>
                    <div
                        style={{
                            width: "1px",
                            height: "3rem",
                            background: "linear-gradient(to bottom, #FF1744, transparent)",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
