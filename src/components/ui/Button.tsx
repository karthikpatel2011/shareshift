"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", glow = false, children, ...props }, ref) => {

        const baseStyles = "relative inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none";

        const variants = {
            primary: "bg-white text-black hover:bg-neutral-200 border border-transparent shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]",
            secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/10 backdrop-blur-md",
            outline: "bg-transparent text-white border border-white/30 hover:border-white/80 hover:bg-white/5",
            ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5",
            accent: "bg-white text-black hover:bg-neutral-200 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] border border-white/50"
        };

        // Strict monochrome primary button
        const brandPrimary = "bg-white text-black border border-white/20 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_45px_rgba(255,255,255,0.4)] hover:scale-[1.02] active:scale-[0.98]";

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-11 px-6 text-base",
            lg: "h-14 px-8 text-lg font-semibold tracking-wide",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    baseStyles,
                    variant === "primary" ? brandPrimary : variants[variant as keyof typeof variants] || variants.outline,
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
                {glow && (
                    <div className="absolute inset-0 -z-10 rounded-lg bg-inherit opacity-40 blur-xl transition-all duration-300 group-hover:opacity-60" />
                )}
            </motion.button>
        );
    }
);
Button.displayName = "Button";
