export default function Footer() {
    return (
        <footer className="w-full bg-[#111111] text-[#F2EFEA] py-16 md:py-24 relative z-30">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-12 md:gap-0">
                {/* Brand Logo & Tagline */}
                <div className="flex flex-col space-y-4">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase font-sans">
                        NOOL
                    </h2>
                    <p className="text-[#888888] font-light tracking-widest text-sm uppercase max-w-xs">
                        Precision. Texture. Identity. <br /> Designed for Life.
                    </p>
                </div>

                {/* Footer Links Grid */}
                <div className="grid grid-cols-2 gap-12 md:gap-24 w-full md:w-auto">
                    {/* Column 1 */}
                    <div className="flex flex-col space-y-4">
                        <span className="text-[#555555] font-mono text-xs uppercase tracking-widest mb-2">Explore</span>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Shop</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Collections</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">About Us</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Journal</a>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col space-y-4">
                        <span className="text-[#555555] font-mono text-xs uppercase tracking-widest mb-2">Support</span>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Contact</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Shipping</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">Returns</a>
                        <a href="#" className="text-sm font-medium tracking-widest uppercase hover:text-[#888888] transition-colors">FAQ</a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="container mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-[#333333] flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-0">
                <p className="text-[#555555] text-xs font-mono tracking-widest uppercase">
                    &copy; {new Date().getFullYear()} NOOL. All Rights Reserved.
                </p>
                <div className="flex gap-6">
                    <a href="#" className="text-[#888888] text-xs font-mono tracking-widest uppercase hover:text-[#F2EFEA] transition-colors">Instagram</a>
                    <a href="#" className="text-[#888888] text-xs font-mono tracking-widest uppercase hover:text-[#F2EFEA] transition-colors">Twitter</a>
                </div>
            </div>
        </footer>
    );
}
