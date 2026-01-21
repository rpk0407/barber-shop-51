"use strict";
"use client";

import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/sections/hero";
import { ExperienceSection } from "@/components/sections/experience";
import { ServicesSection } from "@/components/sections/services";

export default function Home() {
    return (
        <main className="min-h-screen relative bg-neon-dark text-white selection:bg-neon-blue selection:text-black overflow-x-hidden">
            <Header />

            {/* STANDARD VERTICAL STACK WITH Z-INDEX LAYERING FOR DEPTH */}

            {/* 1. HERO - Sets the stage */}
            <div className="relative z-30">
                <HeroSection />
            </div>

            {/* 2. EXPERIENCE - Reveals itself */}
            <div className="relative z-20 -mt-10 md:mt-0">
                <ExperienceSection />
            </div>

            {/* 3. SERVICES - The core content */}
            <div className="relative z-10">
                <ServicesSection />
            </div>

        </main>
    );
}
