"use client";

import React from "react";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
                <div className="absolute top-[20%] right-[30%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        <span className="text-sm font-medium text-neutral-200">The Trusted AI Ads Generator</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        AI Ads That <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
                            Steal Attention.
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-neutral-400 mb-8 max-w-lg leading-relaxed">
                        Generate high-converting video ads for YouTube, TikTok, and Instagram in seconds.
                        Stop editing. Start scaling.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Button size="lg" glow className="w-full sm:w-auto">Get AI Ads</Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto group">
                            <Play className="w-4 h-4 mr-2 fill-white group-hover:fill-neutral-300" />
                            Watch Demo
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-neutral-500 text-sm font-medium">
                        <span>Trusted by:</span>
                        <div className="flex gap-6 grayscale opacity-40 hover:opacity-100 transition-opacity">
                            {/* Simple text placeholders for logos for now, or SVGs if I had them. keeping it text for speed but styled nicely */}
                            <span className="font-bold tracking-wider">ZOMATO</span>
                            <span className="font-bold tracking-wider">SWIGGY</span>
                            <span className="font-bold tracking-wider">CRED</span>
                            <span className="font-bold tracking-wider">boAt</span>
                        </div>
                    </div>
                </motion.div>

                {/* 3D Visual */}
                <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
                    {/* Main Glowing Orb */}
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative w-64 h-64 md:w-96 md:h-96"
                    >
                        {/* Core gradient */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-neutral-500/20 blur-3xl opacity-30 animate-pulse" />

                        {/* Glass Sphere */}
                        <div className="absolute inset-4 rounded-full border border-white/30 bg-gradient-to-b from-white/10 to-transparent backdrop-blur-md shadow-[inset_0_0_60px_rgba(255,255,255,0.1)] relative overflow-hidden">
                            {/* Internal reflection */}
                            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent opacity-50" />

                            {/* Animated Content Inside */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0"
                            >
                                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-white rounded-full blur-[80px] opacity-20" />
                                <div className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 bg-neutral-400 rounded-full blur-[80px] opacity-20" />
                            </motion.div>
                        </div>

                        {/* Floating Rings */}
                        <motion.div
                            animate={{ rotateX: 70, rotateZ: 360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-10 rounded-full border border-white/20 border-dashed"
                            style={{ transformStyle: "preserve-3d" }}
                        />
                        <motion.div
                            animate={{ rotateX: 60, rotateY: 45, rotateZ: -360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute -inset-20 rounded-full border border-white/10"
                            style={{ transformStyle: "preserve-3d" }}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
