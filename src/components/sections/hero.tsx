"use strict";
"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function HeroSection() {
    return (
        <section id="hero" className="relative h-[100dvh] w-full overflow-hidden flex flex-col md:flex-row bg-neon-dark">

            {/* 1. MOBILE: FULL SCREEN BACKGROUND IMAGE MIX */}
            <div className="absolute inset-0 md:relative md:w-1/2 md:h-full z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center md:bg-left"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503951914875-befbb713346b?q=80&w=2070&auto=format&fit=crop')" }}
                />
                {/* Mobile overlay: Dark gradient from bottom to allow text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-neon-dark via-neon-dark/50 to-transparent md:hidden" />
                <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
            </div>

            {/* 2. DESKTOP: RIGHT SIDE BLUE BLOCK */}
            <div className="hidden md:flex w-1/2 h-full relative bg-neon-blue items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent" />
                {/* Floating Insert Image - Standard Motion */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="hidden md:block absolute right-20 top-1/2 -translate-y-1/2 w-64 h-80 z-20 shadow-2xl rotate-3"
                >
                    <div
                        className="w-full h-full bg-cover bg-center border-4 border-white/10"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop')" }}
                    />
                </motion.div>
            </div>

            {/* 3. CENTER/MOBILE: MASSIVE TEXT BRIDGE */}
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center z-30 pt-20 md:pt-0">
                {/* Trust Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex items-center gap-2 mb-4 md:mb-8 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10"
                >
                    <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-neon-blue text-neon-blue" />)}
                    </div>
                    <span className="text-white/80 text-xs font-medium tracking-wide">AVIGNON • 5.0</span>
                </motion.div>

                <motion.h1
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="font-bebas text-[18vw] md:text-[15rem] leading-[0.9] text-white tracking-tighter text-center drop-shadow-2xl"
                >
                    BARBER<span className="md:hidden"><br /></span>SHOP
                    <span className="block text-[15vw] md:hidden text-neon-blue mt-[-20px]">51</span>
                </motion.h1>
            </div>

            {/* 4. CONTENT OVERLAY (Bottom) */}
            <div className="absolute bottom-6 md:bottom-10 left-0 w-full z-40 px-6 md:px-12 flex flex-col md:flex-row justify-between items-end md:items-end gap-6">
                <div className="text-center md:text-left w-full md:w-auto">
                    <h2 className="text-white font-bebas text-xl md:text-2xl tracking-widest uppercase">
                        <span className="text-white/60">Est. 2024</span> <span className="text-neon-blue mx-2">•</span> Precision Cuts
                    </h2>
                    <p className="text-white/70 text-sm max-w-xs mt-2 font-sans mx-auto md:mx-0 hidden md:block">
                        L'art du grooming masculin.<br />Précision. Élégance. Caractère.
                    </p>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto">
                    <Button size="lg" className="w-full md:w-auto bg-neon-blue text-white hover:bg-white hover:text-black border-none shadow-[0_0_20px_rgba(0,51,170,0.4)]">
                        Réserver Maintenant
                    </Button>
                </div>
            </div>

        </section>
    );
}
