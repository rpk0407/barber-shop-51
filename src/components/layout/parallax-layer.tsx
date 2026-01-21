"use strict";
"use client";

import { motion, useTransform, useSpring } from "framer-motion";
import { useScrollContext } from "./scroll-context";

interface ParallaxLayerProps {
    children: React.ReactNode;
    offset?: number; // How much it moves (e.g. 50, -100)
    speed?: number; // Multiplier
    className?: string;
    horizontal?: boolean;
}

export function ParallaxLayer({ children, offset = 50, className }: ParallaxLayerProps) {
    const { scrollYProgress } = useScrollContext();

    // Transform scroll progress (0-1) to pixel offset
    // If offset is positive, it moves faster than container (foreground)
    // If negative, it moves slower (background)
    const x = useTransform(scrollYProgress, [0, 1], [0, offset * -5]);
    const springX = useSpring(x, { stiffness: 400, damping: 40 }); // Smooth physics

    return (
        <motion.div style={{ x: springX }} className={className}>
            {children}
        </motion.div>
    );
}
