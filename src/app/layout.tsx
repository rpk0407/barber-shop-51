import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import { StickyBookingBar } from "@/components/layout/sticky-booking-bar";
import { AmbientBackground } from "@/components/ui/ambient-background";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-bebas-neue"
});

export const metadata: Metadata = {
    title: "Barbershop 51 | Avignon",
    description: "L'expérience barbershop réinventée à Avignon. Précision, ambiance et expertise.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className="scroll-smooth">
            <body className={`${inter.variable} ${bebas.variable} font-sans bg-neon-dark antialiased overflow-x-hidden selection:bg-neon-blue selection:text-neon-dark`}>
                <div className="cinematic-grain" />
                <AmbientBackground />
                <StickyBookingBar />
                {children}
            </body>
        </html>
    );
}
