"use client";

import { motion } from "framer-motion";

export default function ContactSection() {
    return (
        <section className="w-full bg-[#F2EFEA] text-[#111111] py-24 md:py-40 relative z-20">
            {/* Texture Background Layer for the light section */}
            <div
                className="absolute inset-0 z-0 opacity-[0.15] mix-blend-multiply pointer-events-none bg-repeat"
                style={{
                    backgroundImage: "url('/bg_texture/texture1.jpg')",
                    backgroundSize: "600px",
                }}
            />

            <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-16 md:mb-24 flex flex-col items-center"
                >
                    <span className="text-[#555555] font-mono text-sm tracking-[0.3em] uppercase mb-4">Get in Touch</span>
                    <h2 className="text-5xl md:text-8xl font-medium tracking-tighter uppercase mb-6">
                        Contact Us
                    </h2>
                    <p className="text-[#555555] font-light text-lg max-w-md">
                        Have a question about sizing, materials, or an existing order? Our concierge team is here to assist you.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">

                    {/* WhatsApp Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="bg-white/50 backdrop-blur-sm border border-[#111111]/10 p-12 flex flex-col items-center text-center group hover:bg-white/80 transition-colors duration-500"
                    >
                        <div className="w-12 h-12 mb-6 rounded-full border border-[#111111] flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#F2EFEA] transition-colors duration-500">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M12.051 2.083C6.545 2.083 2.062 6.566 2.06 12.071c0 1.758.46 3.473 1.334 4.988L2 22l5.061-1.328a9.886 9.886 0 0 0 4.985 1.336h.005c5.503 0 9.985-4.483 9.988-9.988a9.92 9.92 0 0 0-2.92-7.02A9.875 9.875 0 0 0 12.05 2.083z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium tracking-wide uppercase mb-2">WhatsApp</h3>
                        <p className="text-[#555555] font-light mb-6 text-sm">Direct messaging for quickest response</p>
                        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-[#111111] font-mono tracking-widest text-sm border-b border-[#111111] pb-1 hover:opacity-60 transition-opacity">
                            MESSAGE US
                        </a>
                    </motion.div>

                    {/* Phone Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="bg-white/50 backdrop-blur-sm border border-[#111111]/10 p-12 flex flex-col items-center text-center group hover:bg-white/80 transition-colors duration-500"
                    >
                        <div className="w-12 h-12 mb-6 rounded-full border border-[#111111] flex items-center justify-center group-hover:bg-[#111111] group-hover:text-[#F2EFEA] transition-colors duration-500">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium tracking-wide uppercase mb-2">Phone</h3>
                        <p className="text-[#555555] font-light mb-6 text-sm">Mon-Fri, 9AM to 6PM</p>
                        <a href="tel:+1234567890" className="text-[#111111] font-mono tracking-widest text-sm border-b border-[#111111] pb-1 hover:opacity-60 transition-opacity">
                            +1 234 567 890
                        </a>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
