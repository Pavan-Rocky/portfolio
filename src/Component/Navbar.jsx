// src/Component/Navbar.jsx
import { cn } from "../lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle"; 

const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Academics", href: "#academics" },
    { name: "Contact", href: "#contact" }
];

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isMenuOpen]);

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-300",
                isScrolled 
                    ? "py-3 bg-background/80 backdrop-blur-md shadow-sm border-b border-border/40" 
                    : "py-5 bg-transparent"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between relative">
                
                {/* --- LOGO --- */}
                <a 
                    className="text-xl font-bold text-primary flex items-center gap-2 group relative z-[60]"
                    href="#hero"
                    onClick={handleLinkClick}
                >
                    <span className="flex items-center gap-1">
                        <span className="text-foreground group-hover:text-primary transition-colors duration-300"> Pavan Kumar </span> 
                        <span className="text-primary hidden sm:inline-block">Portfolio</span>
                    </span>
                </a>

                {/* --- DESKTOP MENU & TOGGLE (Right Side) --- */}
                <div className="hidden lg:flex items-center gap-8">
                    {/* Navigation Links */}
                    {navItems.map((item, key) => (
                        <a key={key} href={item.href} className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 group"> 
                            {item.name}
                            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}

                    {/* Separator Line (Optional) */}
                    <div className="h-6 w-[1px] bg-border/50"></div>

                    {/* Theme Toggle at the end */}
                    <ThemeToggle />
                </div>

                {/* --- MOBILE HEADER BUTTONS --- */}
                <div className="lg:hidden flex items-center gap-2 relative z-[60]">
                    {/* Hamburger Button */}
                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="p-2 text-foreground hover:text-primary transition-colors focus:outline-none"
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* --- MOBILE FULL SCREEN MENU OVERLAY --- */}
                <div className={cn(
                    "fixed inset-0 z-[55] flex flex-col items-center justify-center space-y-8 bg-background transition-all duration-300 ease-in-out",
                    isMenuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-5"
                )}>
                    {/* Background Decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>

                    {/* Links */}
                    {navItems.map((item, key) => (
                        <a key={key} href={item.href} onClick={handleLinkClick} className="text-2xl font-semibold text-foreground hover:text-primary transition-transform duration-300 hover:scale-110"> 
                            {item.name}
                        </a>
                    ))}

                    {/* Mobile Theme Toggle */}
                    <div className="mt-8 flex flex-col items-center gap-2 animate-fade-in">
                        <span className="text-sm text-muted-foreground">Switch Theme</span>
                        <ThemeToggle />
                    </div>
                </div>

            </div>
        </nav>
    )
};