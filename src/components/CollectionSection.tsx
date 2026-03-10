"use client";

import { motion } from "framer-motion";

export default function CollectionSection() {
    return (
        <section className="relative w-full z-20 bg-[#F2EFEA]">
            {/* Texture Background Layer */}
            <div
                className="absolute inset-0 z-0 opacity-[0.25] mix-blend-multiply pointer-events-none bg-repeat"
                style={{
                    backgroundImage: "url('/bg_texture/texture1.jpg')",
                    backgroundSize: "600px",
                }}
            />

            <div className="relative z-10 w-full min-h-screen py-24 md:py-40 flex flex-col items-center">
                <div className="container mx-auto px-6 md:px-12">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-center mb-20 md:mb-32"
                    >
                        <h2 className="text-5xl md:text-8xl font-medium tracking-tighter uppercase text-[#111111] mb-6">
                            The Collection
                        </h2>
                        <p className="text-[#555555] font-light tracking-widest uppercase text-sm md:text-base">
                            Season 01 • Form & Function
                        </p>
                    </motion.div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-16 md:gap-y-20 w-full">
                        {[1, 2, 3, 4, 5, 6].map((item, index) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                                viewport={{ once: true, margin: "-50px" }}
                                className="group cursor-pointer flex flex-col"
                            >
                                {/* Img Container */}
                                <div className="w-full aspect-[3/4] bg-[#e6e2db] mb-6 overflow-hidden relative shadow-md group-hover:shadow-2xl transition-shadow duration-500">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 ease-out mix-blend-multiply"
                                        style={{ backgroundImage: "url('/bg_texture/texture1.jpg')" }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/10 backdrop-blur-[2px]">
                                        <span className="text-[#111111] uppercase tracking-widest text-sm border border-[#111111]/30 px-6 py-2 bg-white/50 backdrop-blur-md">View Item</span>
                                    </div>
                                </div>

                                {/* Item Details */}
                                <div className="flex flex-col space-y-2 text-[#111111]">
                                    <h3 className="font-medium tracking-wide uppercase text-lg group-hover:text-black transition-colors duration-300">
                                        Look {String(item).padStart(2, '0')}
                                    </h3>
                                    <p className="font-light text-[#555555] text-sm tracking-wide">
                                        Signature Tailoring
                                    </p>
                                    <span className="font-mono text-sm text-[#888888] mt-2 block">
                                        Coming Soon
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
