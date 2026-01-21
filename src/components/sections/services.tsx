"use strict";
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Scissors, Star, Zap } from "lucide-react";

const services = [
    {
        id: "express",
        name: "Express",
        desc: "Contours & Finitions.",
        price: "15€",
        duration: "15min",
        icon: <Zap className="w-5 h-5" />,
        colSpan: "col-span-1",
        bg: "bg-white/5"
    },
    {
        id: "classic",
        name: "Coupe Classique",
        desc: "Ciseaux/Tondeuse + Coiffage.",
        price: "25€",
        duration: "30min",
        icon: <Scissors className="w-5 h-5" />,
        colSpan: "col-span-1 md:col-span-2", // Wider
        bg: "bg-white/5"
    },
    {
        id: "signature",
        name: "Signature 51",
        desc: "Coupe + Barbe + Soin Visage + Serviette Chaude. L'expérience ultime.",
        price: "45€",
        duration: "1h",
        featured: true,
        icon: <Star className="w-6 h-6 fill-neon-blue text-neon-blue" />,
        colSpan: "col-span-1 md:col-span-2 row-span-2", // BIGGEST (Anchor)
        bg: "bg-gradient-to-br from-neon-blue/20 to-neon-dark border-neon-blue/30"
    },
    {
        id: "beard",
        name: "Rituel Barbe",
        desc: "Taille, traçage & soins.",
        price: "20€",
        duration: "20min",
        icon: <Scissors className="w-5 h-5 rotate-90" />,
        colSpan: "col-span-1",
        bg: "bg-white/5"
    },
    {
        id: "color",
        name: "Color / Design",
        desc: "Freestyle ou Teinture.",
        price: "+10€",
        duration: "Var.",
        icon: <Zap className="w-5 h-5" />,
        colSpan: "col-span-1",
        bg: "bg-white/5"
    },
];

export function ServicesSection() {
    return (
        <section id="services" className="relative w-full py-24 px-4 md:px-0 flex items-center justify-center bg-transparent">

            <div className="max-w-5xl w-full mx-auto relative z-10">

                {/* Psychological Header: Focus on "Investment", not "Cost" */}
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-5xl md:text-7xl font-bebas text-white mb-2">
                        MENU
                    </h2>
                    <p className="text-white/50 font-sans max-w-sm">
                        Investissez dans votre image.
                        <span className="text-neon-blue mx-2">///</span>
                        Choix simple, résultat premium.
                    </p>
                </div>

                {/* BENTO GRID LAYOUT */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
                    {services.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className={`
                        ${item.colSpan}
                        ${item.bg} 
                        relative p-6 rounded-3xl border border-white/10 hover:border-white/20 
                        flex flex-col justify-between group overflow-hidden transition-all duration-300
                        hover:bg-white/10
                    `}
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-neon-blue/20 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl" />

                            <div className="flex justify-between items-start">
                                <div className="p-2 bg-white/5 rounded-full text-white/80 group-hover:text-neon-blue transition-colors">
                                    {item.icon}
                                </div>
                                {item.featured && (
                                    <span className="px-3 py-1 bg-neon-blue text-black text-[10px] font-bold uppercase tracking-wider rounded-full">
                                        Populaire
                                    </span>
                                )}
                                <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                            </div>

                            <div>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="text-2xl font-bebas text-white">{item.name}</h3>
                                    <span className={`text-xl font-bold ${item.featured ? 'text-neon-blue' : 'text-white'}`}>
                                        {item.price}
                                    </span>
                                </div>
                                <p className="text-sm text-white/50 leading-tight pr-4">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
