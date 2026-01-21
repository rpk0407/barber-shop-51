"use strict";
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

import { ScrollContext } from "./scroll-context";

export function HorizontalScrollWrapper({ children }: { children: React.ReactNode }) {
    const targetRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);
    const skew = useTransform(scrollYProgress, [0, 1], [0, -2]); // Subtle skew effect based on velocity simulation
    const springSkew = useSpring(skew, { stiffness: 200, damping: 30 });

    return (
        <div ref={targetRef} className="relative h-[300vh] bg-neon-dark">
            <div className="sticky top-0 h-screen overflow-hidden flex items-center perspective-1000">
                <ScrollContext.Provider value={{ scrollYProgress }}>
                    <motion.div
                        style={{ x, skewX: springSkew }}
                        className="flex w-[300vw] h-full"
                    >
                        {children}
                    </motion.div>
                </ScrollContext.Provider>
            </div>
        </div>
    );
}
