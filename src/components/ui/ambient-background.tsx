"use strict";
"use client";

export function AmbientBackground() {
    return (
        <div className="fixed inset-0 pointer-events-none -z-50 bg-neon-dark">
            {/* Deep Atmospheric Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#050508] via-[#001030] to-[#050508]" />

            {/* Subtle Moving Abstract Light (Optional "Northern Lights" effect in deep blue) */}
            <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-neon-blue/5 rounded-full blur-[100px] animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-neon-blue/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
    );
}
