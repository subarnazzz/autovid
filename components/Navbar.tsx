"use client";

import Link from "next/link";
import { brand } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import { Bot, } from "lucide-react";
import { RequestAccessModal } from "@/components/RequestAccessModal";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={cn(
            "fixed top-0 w-full z-50 transition-all duration-300 py-4",
            scrolled ? "" : "bg-transparent"
        )}>
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Left Side: Logo + Nav Links */}
                <div className={cn(
                    "flex items-center transition-all duration-300 ease-in-out",
                    scrolled
                        ? "bg-[#0f172a]/80 backdrop-blur-md border border-white/10 rounded-full px-6 py-2 gap-6 shadow-lg"
                        : "gap-8"
                )}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 text-white group-hover:scale-105 transition-transform duration-300">
                            <Bot size={20} />
                        </div>
                        <span className="font-bold text-xl text-white tracking-tight">
                            {brand.name}
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6">
                        {brand.links.nav.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-gray-200 hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Right Side: CTA */}
                <div className="flex items-center gap-4">
                    {/* Book a Call Button */}
                    <RequestAccessModal>
                        <Button
                            variant="default"
                            size="sm"
                            className={cn(
                                "hidden md:inline-flex rounded-full text-black transition-all duration-300",
                                scrolled
                                    ? "bg-white hover:bg-gray-200 px-6 h-10 shadow-lg"
                                    : "bg-white hover:bg-gray-200 px-6"
                            )}
                        >
                            Book a Call
                        </Button>
                    </RequestAccessModal>

                    {/* Request Access Button */}
                    <RequestAccessModal>
                        <Button
                            variant="secondary"
                            className={cn(
                                "hidden md:inline-flex rounded-full text-white border-0 transition-all duration-300",
                                scrolled
                                    ? "bg-[#0f172a]/80 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:text-black px-6 h-10 shadow-lg"
                                    : "bg-white/10 hover:bg-white/20 px-6"
                            )}
                        >
                            Request Access
                        </Button>
                    </RequestAccessModal>
                </div>
            </div>
        </nav>
    );
}
