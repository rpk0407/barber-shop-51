"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
    { label: "Accueil", href: "#hero" },
    { label: "L'Expérience", href: "#experience" },
    { label: "Services", href: "#services" },
    { label: "Galerie", href: "#galerie" },
    { label: "Avis", href: "#avis" },
    { label: "Contact", href: "#contact" },
];

export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none",
                    scrolled ? "py-4" : "py-6"
                )}
            >
                <div className="max-w-[1920px] mx-auto px-6 md:px-12 flex justify-between items-center pointer-events-auto">
                    {/* Logo */}
                    <a href="#" className="relative z-50 group">
                        <div className="flex flex-col leading-none font-bebas">
                            <span className="text-2xl text-white tracking-widest">BARBERSHOP</span>
                            <span className="text-4xl text-neon-blue text-glow group-hover:scale-110 transition-transform origin-left">51</span>
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8 bg-black/20 backdrop-blur-md px-8 py-3 rounded-full border border-white/5">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="text-sm font-medium text-white/70 hover:text-white uppercase tracking-wider transition-colors relative group"
                            >
                                {item.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover:w-full box-glow" />
                            </a>
                        ))}
                        <div className="w-px h-6 bg-white/10 mx-2" />
                        <Button size="sm" variant="primary">
                            Réserver
                        </Button>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden relative z-50 p-2 text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.4 }}
                        className="fixed inset-0 z-40 bg-neon-dark/95 backdrop-blur-xl flex items-center justify-center md:hidden"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {navItems.map((item, i) => (
                                <motion.a
                                    key={item.label}
                                    href={item.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-2xl font-bebas text-white hover:text-neon-blue transition-colors"
                                >
                                    {item.label}
                                </motion.a>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <Button size="lg" onClick={() => setMobileMenuOpen(false)}>
                                    Réserver maintenant
                                </Button>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
