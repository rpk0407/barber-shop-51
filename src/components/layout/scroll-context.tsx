"use strict";
"use client";

import { createContext, useContext } from "react";
import { MotionValue } from "framer-motion";

interface ScrollContextType {
    scrollYProgress: MotionValue<number>;
}

export const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export function useScrollContext() {
    const context = useContext(ScrollContext);
    if (!context) {
        throw new Error("useScrollContext must be used within a HorizontalScrollWrapper");
    }
    return context;
}
