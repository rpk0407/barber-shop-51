"use strict";
"use client";

import { Button } from "@/components/ui/button";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export function StickyBookingBar() {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Show only after scrolling past the hero (approx 500px)
        setVisible(latest > 500);
    });

    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: visible ? 0 : 100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-neon-dark/80 backdrop-blur-lg border-t border-white/10 md:hidden"
        >
            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                    <span className="text-white font-bebas text-xl">Barbershop 51</span>
                    <span className="text-white/50 text-xs">Avignon Centre</span>
                </div>
                <Button size="sm" className="w-full max-w-[160px] shadow-[0_0_15px_rgba(0,51,170,0.5)]">
                    Réserver
                </Button>
            </div>
        </motion.div>
    );
}
