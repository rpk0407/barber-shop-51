"use client";

import { motion } from "framer-motion";
import { HexPattern } from "@/components/ui/hex-pattern";
import { Compass, Sparkles, Scissors } from "lucide-react";

const pillars = [
    {
        icon: <Scissors className="w-10 h-10" />,
        title: "Précision",
        desc: "Chaque coupe est réalisée avec une précision chirurgicale. Dégradés parfaits, lignes nettes.",
    },
    {
        icon: <Sparkles className="w-10 h-10" />,
        title: "Ambiance",
        desc: "Notre salon aux hexagones LED crée une atmosphère unique, moderne et relaxante.",
    },
    {
        icon: <Compass className="w-10 h-10" />,
        title: "Expertise",
        desc: "Des années d'expérience sur toutes les textures de cheveux : lisses, bouclés, crépus.",
    },
];

export function ExperienceSection() {
    return (
        <section id="experience" className="relative w-full py-24 md:py-32 flex items-center overflow-hidden bg-transparent">
            <HexPattern opacity={0.05} />

            <div className="max-w-[1920px] mx-auto px-6 md:px-20 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="max-w-6xl mx-auto"
                >
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-px bg-neon-blue shadow-[0_0_10px_#00d4ff]" />
                        <span className="text-sm uppercase tracking-widest font-medium text-neon-blue drop-shadow-[0_0_5px_rgba(0,212,255,0.5)]">
                            L&apos;Expérience
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase leading-none font-bebas">
                        Plus qu'une coupe,<br />
                        <span className="text-neon-blue text-glow">une expérience</span>
                    </h2>

                    <p className="text-white/60 text-lg max-w-2xl mb-16 border-l-2 border-white/10 pl-6">
                        Un cadre unique avec nos hexagones LED signature, un sol en marbre,
                        et une attention particulière à chaque détail.
                    </p>

                    {/* Pillars Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={pillar.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                                className="p-8 bg-white/5 border border-white/10 hover:border-neon-blue/50 rounded-xl transition-all duration-300 group hover:-translate-y-2 hover:bg-white/[0.07]"
                            >
                                <div className="mb-6 text-neon-blue group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(0,212,255,0.4)]">
                                    {pillar.icon}
                                </div>
                                <h3 className="text-2xl font-bebas text-white mb-3 tracking-wide">{pillar.title}</h3>
                                <p className="text-white/50 leading-relaxed font-sans text-sm">{pillar.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
