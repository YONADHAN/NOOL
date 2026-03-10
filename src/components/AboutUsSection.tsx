"use client";

import { motion } from "framer-motion";

export default function AboutUsSection() {
    return (
        <section className="w-full bg-[#111111] text-[#F2EFEA] py-24 md:py-40 relative z-20 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16 md:gap-24">

                {/* Image / Visual Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2"
                >
                    <div className="relative aspect-[4/5] w-full max-w-lg mx-auto md:mx-0 overflow-hidden bg-[#1a1a1a]">
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay hover:scale-105 transition-transform duration-1000 ease-out"
                            style={{ backgroundImage: "url('/bg_texture/texture1.jpg')" }}
                        />
                        {/* A decorative border to give it an editorial frame */}
                        <div className="absolute inset-4 border border-[#F2EFEA]/20 pointer-events-none" />
                    </div>
                </motion.div>

                {/* Content Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2 flex flex-col justify-center space-y-8"
                >
                    <div className="flex flex-col space-y-2">
                        <span className="text-[#888888] font-mono text-sm tracking-[0.3em] uppercase">Behind The Brand</span>
                        <h2 className="text-5xl md:text-7xl font-medium tracking-tighter uppercase text-[#F2EFEA]">
                            The <br className="hidden md:block" /> Atelier
                        </h2>
                    </div>

                    <p className="text-[#a0a0a0] font-light leading-relaxed text-lg max-w-xl">
                        NOOL was born from a desire to strip away the excess and focus entirely on form, function, and fabric. We believe that true luxury lies in the unseen details—the weight of the hem, the tension of the thread, the texture against the skin.
                    </p>

                    <p className="text-[#a0a0a0] font-light leading-relaxed text-lg max-w-xl">
                        Every piece in our collection is meticulously crafted to serve as an anchor in your wardrobe, designed not just for a season, but for life. We embrace the raw, the refined, and the spaces in between.
                    </p>

                    <div className="pt-4 border-t border-[#333333] w-max">
                        <span className="text-[#F2EFEA] font-medium tracking-widest uppercase text-sm block mb-2">Based in Studio</span>
                        <span className="text-[#555555] font-mono tracking-widest uppercase text-xs">Est. 2024</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
