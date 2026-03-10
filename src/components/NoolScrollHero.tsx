"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 40;

const getFramePath = (index: number) => {
    const paddedIndex = String(index).padStart(4, "0");
    return `/frames/frame_${paddedIndex}.webp`;
};

export default function NoolScrollHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [progressText, setProgressText] = useState("0%");

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    useEffect(() => {
        let imagesLoaded = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
                imagesLoaded++;
                setProgressText(`${Math.round((imagesLoaded / FRAME_COUNT) * 100)}%`);
                if (imagesLoaded === FRAME_COUNT) {
                    setLoaded(true);
                }
            };
            loadedImages[i - 1] = img;
        }
        setImages(loadedImages);
    }, []);

    const renderCanvas = useCallback((index: number) => {
        if (!canvasRef.current || !images[index]) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        const scaleFile = window.devicePixelRatio || 1;

        canvas.width = window.innerWidth * scaleFile;
        canvas.height = window.innerHeight * scaleFile;

        ctx.scale(scaleFile, scaleFile);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const iw = img.width;
        const ih = img.height;

        // On mobile phones (cw < 768px), we use `Math.max` for an object-fit: cover feel
        // to ensure the logo animation fills the tall viewport beautifully.
        // On desktop, we use `Math.min` to ensure the logo isn't cut off horizontally.
        const scale = cw < 768 ? Math.max(cw / iw, ch / ih) : Math.min(cw / iw, ch / ih);
        const w = iw * scale;
        const h = ih * scale;
        const x = cw / 2 - w / 2;
        const y = ch / 2 - h / 2;

        ctx.drawImage(img, x, y, w, h);
    }, [images]);

    useEffect(() => {
        if (loaded && images.length > 0) {
            requestAnimationFrame(() => renderCanvas(Math.floor(frameIndex.get())));
        }
    }, [loaded, images, frameIndex, renderCanvas]);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (loaded) {
            const idx = Math.floor(latest);
            requestAnimationFrame(() => renderCanvas(idx));
        }
    });

    useEffect(() => {
        const handleResize = () => {
            if (loaded) {
                requestAnimationFrame(() => renderCanvas(Math.floor(frameIndex.get())));
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [loaded, frameIndex, renderCanvas]);

    // Storytelling overlay animations
    // 0% - 15%
    const text1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
    const text1Y = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    // 15% - 45%
    const text2Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
    const text2X = useTransform(scrollYProgress, [0.15, 0.3], [-50, 0]);

    // 45% - 75%
    const text3Opacity = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0, 1, 0]);
    const text3X = useTransform(scrollYProgress, [0.45, 0.6], [50, 0]);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#F2EFEA]">
            {!loaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F2EFEA] text-[#111111]">
                    <div className="text-xl font-medium tracking-widest uppercase mb-4 animate-pulse">Loading Craft...</div>
                    <div className="text-sm text-[#555555] font-mono tracking-widest">{progressText}</div>
                </div>
            )}
            <div className={`sticky top-0 h-screen w-full overflow-hidden ${!loaded ? 'opacity-0' : 'opacity-100 transition-opacity duration-1000'}`}>
                {/* Canvas Background */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 z-0 bg-transparent w-full h-full select-none"
                    style={{ width: '100vw', height: '100vh', WebkitUserSelect: 'none', userSelect: 'none' }}
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                />

                {/* Storytelling Overlays */}
                <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center px-6 md:px-24 lg:px-32">

                    <motion.div
                        style={{ opacity: text1Opacity, y: text1Y }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center"
                    >
                        <h1 className="text-5xl md:text-7xl font-medium tracking-tighter mb-4 text-[#111111]">Crafted by Thread</h1>
                        <p className="text-xl md:text-2xl text-[#555555] font-light">Designed for Life</p>
                    </motion.div>

                    <motion.div
                        style={{ opacity: text2Opacity, x: text2X }}
                        className="absolute inset-y-0 left-0 flex flex-col justify-center px-6 md:px-24 lg:px-32 w-full md:w-1/2 text-center md:text-left items-center md:items-start"
                    >
                        <h2 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight text-[#111111]">
                            Every Detail <br /> Matters
                        </h2>
                    </motion.div>

                    <motion.div
                        style={{ opacity: text3Opacity, x: text3X }}
                        className="absolute inset-y-0 right-0 flex flex-col justify-center px-6 md:px-24 lg:px-32 text-center md:text-right items-center md:items-end w-full md:w-1/2"
                    >
                        <h2 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight text-[#111111]">
                            Precision.<br /> Texture.<br /> Identity.
                        </h2>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
