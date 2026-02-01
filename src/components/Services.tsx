"use client";

import React from "react";
import { motion } from "framer-motion";
import { Video, Zap, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

const services = [
    {
        icon: <Video className="w-8 h-8 text-neutral-200" />,
        title: "AI Video Ads",
        description: "Instantly convert product URLs into high-energy video ads perfect for TikTok, Reels, and Shorts. No editing skills required.",
        bg: "bg-white/10"
    },
    {
        icon: <Zap className="w-8 h-8 text-white" />,
        title: "AI Ad Strategy",
        description: "Our AI analyzes millions of winning ads to generate scripts and hooks that actually convert viewers into buyers.",
        bg: "bg-white/5"
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-neutral-300" />,
        title: "Scale Faster",
        description: "Test creative variations at scale. Automatically replace underperforming ads with new winners without lifting a finger.",
        bg: "bg-white/10"
    }
];

export default function Services() {
    return (
        <section id="features" className="py-24 relative overflow-hidden bg-black">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for <span className="text-gradient">Viral Growth</span></h2>
                    <p className="text-neutral-400 text-lg">
                        Stop guessing what works. Let ShareShift's neural engine generate, test, and optimize your ad creatives 24/7.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -5 }}
                            className="group p-8 rounded-2xl border border-white/10 bg-black hover:bg-neutral-900/50 hover:border-white/30 transition-all duration-300 relative overflow-hidden flex flex-col h-full"
                        >
                            {/* Hover Gradient */}
                            <div
                                className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br from-white via-white to-transparent`}
                            />

                            <div className={`w-16 h-16 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5`}>
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                            <p className="text-neutral-400 leading-relaxed mb-8 flex-grow">
                                {service.description}
                            </p>

                            <div className="flex items-center text-white font-medium group-hover:translate-x-2 transition-transform cursor-pointer">
                                Learn more <ArrowRight className="w-4 h-4 ml-2" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
