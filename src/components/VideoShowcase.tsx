"use client";

import React, { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function VideoShowcase() {
    return (
        <section id="showcase" className="py-24 bg-black relative">
            {/* Background ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-neutral-800/20 blur-[150px] opacity-20 pointer-events-none" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col gap-16 items-center">

                    {/* Header */}
                    <div className="text-center max-w-3xl space-y-6">
                        <h2 className="text-4xl font-bold">
                            Generated in <br />
                            <span className="text-neutral-400">Seconds.</span>
                        </h2>
                        <p className="text-neutral-400 text-lg">
                            Our model understands pacing, hooked intros, and viral visual styles. It's not just a video editor; it's a creative director in your pocket.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="text-2xl font-bold text-white">10x</div>
                                <div className="text-sm text-neutral-400">Faster production speed</div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                                <div className="text-2xl font-bold text-white">85%</div>
                                <div className="text-sm text-neutral-400">Lower cost per creative</div>
                            </div>
                        </div>
                    </div>

                    {/* Video Grid */}
                    <div className="w-full grid md:grid-cols-3 gap-8">
                        {["aw_tE3ZONcM", "iVdiRqXL8E4", "uJjMhnKIGIk"].map((id, index) => (
                            <motion.div
                                key={id}
                                initial={{ scale: 0.95, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 aspect-[9/16] md:aspect-video group"
                            >
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${id}`}
                                    title={`YouTube video player ${index + 1}`}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                    className="absolute inset-0 w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500"
                                ></iframe>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
