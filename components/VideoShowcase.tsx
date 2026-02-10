"use client";

import { brand } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function VideoShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);
    const items = brand.content.videoShowcase.items;

    // Auto-play / Carousel logic
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % items.length);
        }, 6000);

        return () => clearInterval(interval);
    }, [items.length]);

    return (
        <section className="py-24 bg-white text-black overflow-hidden">
            <div className="container mx-auto px-4 mb-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                    {brand.content.videoShowcase.title}
                </h2>
            </div>

            {/* Carousel Container */}
            <div className="relative w-full max-w-[1100px] mx-auto px-4 overflow-hidden">
                <div
                    className="flex transition-transform duration-700 ease-in-out [--slide-width:100%] md:[--slide-width:33.333%]"
                    style={{ transform: `translateX(calc(-${activeIndex} * var(--slide-width)))` }}
                >
                    {[...items, ...items].map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="w-full md:w-1/3 flex-shrink-0 px-2 group"
                        >
                            <div className="flex gap-2 p-2 rounded-xl bg-white hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 justify-center">
                                {/* Pair Container */}

                                {/* Generated Card */}
                                <div className="space-y-3 w-full">
                                    <div className="relative w-full h-[250px] rounded-2xl overflow-hidden bg-gray-100 shadow-md ring-4 ring-white group">
                                        <video
                                            src={item.generated}
                                            poster={item.reference}
                                            className="w-full h-full object-cover"
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                            <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white">
                                                <Play size={12} fill="currentColor" />
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-center text-xs text-gray-900 font-semibold">
                                        Generated
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Navigation Dots */}
                <div className="flex items-center justify-center gap-4 mt-12">
                    <button
                        onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <div className="flex gap-2">
                        {items.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveIndex(idx)}
                                className={cn(
                                    "h-2 rounded-full transition-all duration-300",
                                    activeIndex === idx
                                        ? "w-8 bg-black"
                                        : "w-2 bg-gray-300 hover:bg-gray-400"
                                )}
                            />
                        ))}
                    </div>

                    <button
                        onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Input Section */}
            <div className="container mx-auto px-4 mt-20 max-w-3xl">
                <div className="flex flex-col md:flex-row items-center gap-4 p-2 bg-gray-100 rounded-full border border-gray-200">
                    <span className="pl-6 text-sm font-medium text-gray-500 whitespace-nowrap hidden md:inline-block">
                        Create video from a template
                    </span>

                    <div className="flex-1 w-full bg-white rounded-full px-4 py-2 flex items-center">
                        <Input
                            placeholder="https://tiktok.com/@user/video/..."
                            className="border-none shadow-none focus-visible:ring-0 text-gray-600 placeholder:text-gray-300 h-9"
                        />
                    </div>

                    <Button className="rounded-full px-8 bg-black text-white hover:bg-gray-800 h-10 w-full md:w-auto">
                        Enter
                    </Button>
                </div>
            </div>
        </section>
    );
}
