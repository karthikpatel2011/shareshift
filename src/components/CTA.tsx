"use client";

import React from "react";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";

export default function CTA() {
    return (
        <section className="relative py-32 overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-black">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-white/10 via-neutral-500/10 to-white/10 blur-[120px] rounded-full"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight mb-8">
                        Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">Shift</span> Your Growth?
                    </h2>
                    <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto mb-12">
                        Join 5,000+ forward-thinking brands dominating their niches with AI-first creative strategies.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Button size="lg" glow className="w-full sm:w-auto px-10 py-6 text-lg">Start Free Trial</Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto px-10 py-6 text-lg">Book Demo</Button>
                    </div>
                    <p className="mt-8 text-sm text-gray-500">No credit card required. Cancel anytime.</p>
                </motion.div>
            </div>
        </section>
    );
}
