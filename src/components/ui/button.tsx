"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
}

// Convert standard button props to motion button props
type MotionButtonProps = ButtonProps & HTMLMotionProps<"button">;

export const Button = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {

        const variants = {
            primary: "bg-neon-blue text-black font-bold hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]",
            secondary: "bg-white/10 text-white hover:bg-white/20",
            outline: "border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)]"
        };

        const sizes = {
            sm: "px-4 py-2 text-xs",
            md: "px-8 py-3 text-sm",
            lg: "px-10 py-4 text-base"
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "relative overflow-hidden uppercase tracking-wider transition-all duration-300",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                <span className="relative z-10">{children}</span>
                {variant === 'primary' && (
                    <div className="absolute inset-0 bg-white transform -translate-x-full hover:translate-x-0 transition-transform duration-300 opacity-20" />
                )}
            </motion.button>
        );
    }
);

Button.displayName = "Button";
