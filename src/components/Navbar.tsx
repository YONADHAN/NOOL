export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 flex justify-between items-center text-[#111111] bg-transparent mix-blend-multiply">
            <div className="text-2xl font-bold tracking-tighter uppercase font-sans cursor-pointer hover:opacity-70 transition-opacity">
                NOOL
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase ">
                <a href="#" className="hover:opacity-60 transition-opacity">Shop</a>
                <a href="#" className="hover:opacity-60 transition-opacity">Collections</a>
                <a href="#" className="hover:opacity-60 transition-opacity">About</a>
                <a href="#" className="hover:opacity-60 transition-opacity">Contact</a>
            </div>
        </nav>
    );
}
