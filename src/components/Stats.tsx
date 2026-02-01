"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";

function Counter({ from = 0, to, suffix = "", duration = 2 }: { from?: number, to: number, suffix?: string, duration?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(from);
    const springValue = useSpring(motionValue, { stiffness: 50, damping: 15 });
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            motionValue.set(to);
        }
    }, [isInView, to, motionValue]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest) + suffix;
            }
        });
    }, [springValue, suffix]);

    return <span ref={ref} />;
}

export default function Stars() {
    return (
        <section className="py-24 bg-black border-t border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/20 via-black to-black opacity-40" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">

                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <h3 className="text-4xl md:text-5xl font-bold font-display text-white">
                            <Counter to={12} suffix="M+" />
                        </h3>
                        <p className="text-neutral-400 font-medium">Ad Views Generated</p>
                    </div>

                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <h3 className="text-4xl md:text-5xl font-bold font-display text-white">
                            <Counter to={340} suffix="%" />
                        </h3>
                        <p className="text-neutral-400 font-medium">Avg. ROAS Increase</p>
                    </div>

                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <h3 className="text-4xl md:text-5xl font-bold font-display text-white">
                            <Counter to={24} suffix="/7" />
                        </h3>
                        <p className="text-neutral-400 font-medium">Support & Uptime</p>
                    </div>

                </div>

                <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Why Top Brands Trust ShareShift</h2>
                        <p className="text-neutral-400 leading-relaxed">
                            We don't just generate video; we generate performance. Our proprietary AI models are trained on high-converting advertising datasets, ensuring every frame is optimized for engagement and conversion.
                        </p>
                        <ul className="space-y-3">
                            {["GDPR Compliant", "Commercial Rights Included", "4K Resolution Export", "Multi-Platform Formatting"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-neutral-300">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative p-8 rounded-2xl bg-black border border-white/10 group overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <blockquote className="relative z-10 text-xl font-medium leading-relaxed italic text-neutral-200">
                            "ShareShift completely transformed our paid acquisition. We're launching 50+ creatives a week now, and our CPA has dropped by nearly 40%. It's unfair competitive advantage."
                        </blockquote>
                        <div className="mt-6 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-neutral-800 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-neutral-600 to-neutral-400" />
                            </div>
                            <div>
                                <div className="font-bold text-white">Alex Chen</div>
                                <div className="text-sm text-neutral-500">CMO, TechFlow</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
