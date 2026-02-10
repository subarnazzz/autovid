"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Edit3, Image as ImageIcon, Video, Sparkles, Upload, ArrowRight, Loader2, User, Image } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroInteractive() {
    const [activeTab, setActiveTab] = useState("AI UGC");
    const [activeMode, setActiveMode] = useState("Talking Head");
    const [isGenerating, setIsGenerating] = useState(false);
    const [prompt, setPrompt] = useState("Generate a UGC video of someone using our skincare product");

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
        }, 3000);
    };

    return (
        <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-10">
            {/* Fake Browser Toolbar / Dashboard Header */}
            <div className="bg-gray-50 border-b p-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1 px-2">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                    <div className="flex items-center gap-4 ml-4">
                        {["Chat", "AI UGC", "Product Launch"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-2",
                                    activeTab === tab
                                        ? "bg-white text-black shadow-sm"
                                        : "text-gray-500 hover:bg-gray-200/50"
                                )}
                            >
                                {tab === "Chat" && <Edit3 size={14} />}
                                {tab === "AI UGC" && <Video size={14} />}
                                {tab}
                            </button>
                        ))}
                        <button className="p-1.5 hover:bg-gray-200 rounded-md text-gray-400">
                            +
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-medium text-gray-500 mr-2">
                    <div className="flex items-center gap-1"><Upload size={14} /> Library</div>
                    <div className="flex items-center gap-1"><Sparkles size={14} /> 1,000 tokens</div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row h-auto md:h-[600px] bg-white text-black">
                {/* Left Sidebar / Chat Interface */}
                <div className="w-full md:w-1/3 border-r border-gray-100 p-6 flex flex-col relative h-[400px] md:h-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                                <Sparkles size={14} />
                            </div>
                            Ask AutoVids <span className="text-gray-300 ml-2 font-normal">93/100</span>
                        </div>
                        <div className="flex gap-2 text-gray-400">
                            <button className="hover:text-black">+</button>
                        </div>
                    </div>

                    {/* Chat Bubble */}
                    <div className="bg-gray-50 rounded-2xl rounded-tl-sm p-4 text-sm mb-6 relative group border border-gray-100">
                        <p className="text-gray-700">{prompt}</p>
                        <button
                            className="absolute -right-2 -top-2 bg-white rounded-full p-1 shadow-sm border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => setPrompt("Create a viral interaction video for TikTok")}
                        >
                            <Edit3 size={12} />
                        </button>
                    </div>

                    <div className="space-y-4 text-sm text-gray-600 animate-in fade-in slide-in-from-left-2 duration-500 delay-150">
                        <p>I can help you create a UGC-style video! Here's what I'll generate:</p>

                        <div>
                            <h4 className="font-semibold text-black mb-1">Scene Setup</h4>
                            <ul className="list-disc pl-4 space-y-1">
                                <li>Natural bathroom lighting</li>
                                <li>Casual, authentic feel</li>
                                <li>Product prominently featured</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-black mb-1">Script Ideas</h4>
                            <ul className="list-disc pl-4 space-y-1">
                                <li>"This changed my morning routine"</li>
                                <li>Before/after skin comparison</li>
                                <li>Quick tutorial format</li>
                            </ul>
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="mt-auto relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white to-transparent -top-20 z-10 pointer-events-none"></div>
                        <div className="relative z-20 bg-white border border-gray-200 rounded-xl p-2 flex items-center gap-2 shadow-sm">
                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                <Sparkles size={16} />
                            </div>
                            <input
                                type="text"
                                placeholder="Ask AutoVids anything..."
                                className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-400"
                            />
                            <button
                                onClick={handleGenerate}
                                className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Content Area */}
                <div className="w-full md:flex-1 bg-gray-50/50 p-6 flex flex-col h-[500px] md:h-auto">
                    {/* Gallery Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-full">
                        {/* Main Preview - Large */}
                        <div className="col-span-2 row-span-2 bg-black rounded-xl overflow-hidden relative group">

                            <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                                {activeTab === "AI UGC" ? (
                                    <div className="relative w-full h-full">

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                                        <img
                                            src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop"
                                            alt="Video Preview"
                                            className="w-full h-full object-cover opacity-80"
                                        />
                                        <div className="absolute bottom-4 left-4 z-20 text-white">
                                            <div className="flex items-center gap-2 text-xs font-medium mb-1">
                                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                                                Recording
                                            </div>
                                            <p className="font-medium">Morning Routine V1.mp4</p>
                                        </div>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                                            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                                                <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1"></div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <span className="text-gray-600">Select a template</span>
                                )}
                            </div>
                        </div>

                        {/* Smaller Tiles */}
                        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 relative group cursor-pointer hover:shadow-md transition-shadow">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop"
                                alt="Blonde Woman"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/60 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                Portrait
                            </div>
                        </div>

                        <div className="bg-white rounded-xl overflow-hidden border border-gray-100 relative group cursor-pointer hover:shadow-md transition-shadow">
                            <img
                                src="https://images.unsplash.com/photo-1512353087810-25dfcd100962?q=80&w=1887&auto=format&fit=crop"
                                alt="Cream"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-medium">
                                {isGenerating ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <Loader2 className="animate-spin" size={16} />
                                        Generating...
                                    </div>
                                ) : (
                                    <span>Skin Care</span>
                                )}
                            </div>
                        </div>

                        {/* Bottom Control Bar  */}
                        <div className="col-span-4 mt-auto flex flex-col gap-2">
                            {/* Tabs */}
                            <div className="flex justify-center mb-2">
                                <div className="bg-black/80 backdrop-blur-md text-white rounded-full p-1 flex gap-1 shadow-lg">
                                    {[
                                        { name: "Talking Head", icon: ImageIcon },
                                        { name: "Motion", icon: Video },
                                        { name: "Video", icon: Video }
                                    ].map((mode) => (
                                        <Button
                                            key={mode.name}
                                            onClick={() => setActiveMode(mode.name)}
                                            variant="ghost"
                                            size="sm"
                                            className={cn(
                                                "text-xs h-8 rounded-full px-4 transition-all duration-200",
                                                activeMode === mode.name
                                                    ? "bg-white/20 text-white shadow-sm"
                                                    : "text-gray-400 hover:bg-white/20 hover:text-white"
                                            )}
                                        >
                                            <mode.icon size={14} className="mr-2" />
                                            {mode.name}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            {/* Prompt Input Area */}
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                                <div className="flex items-start gap-3">
                                    <div className="flex-1">
                                        <textarea
                                            className="w-full resize-none outline-none text-sm text-gray-700 placeholder:text-gray-400 font-medium bg-transparent"
                                            placeholder="A product showcase with smooth camera movements and elegant lighting"
                                            rows={2}
                                        />
                                        <div className="flex items-center gap-2 mt-2">
                                            <Button variant="outline" size="sm" className="h-7 text-[10px] px-2 gap-1 text-gray-500 bg-gray-50 border-gray-100">
                                                <Sparkles size={10} /> Templates
                                            </Button>
                                            <Button variant="outline" size="sm" className="h-7 text-[10px] px-2 gap-1 text-gray-500 bg-gray-50 border-gray-100">
                                                <User size={10} /> Actor
                                            </Button>
                                            <Button variant="outline" size="sm" className="h-7 text-[10px] px-2 gap-1 text-gray-500 bg-gray-50 border-gray-100">
                                                <Image size={10} /> Reference
                                            </Button>
                                            <div className="ml-auto flex items-center gap-2">
                                                <span className="text-[10px] text-gray-400 font-medium">Sora 2</span>
                                                <span className="text-[10px] text-gray-400 font-medium">9:16</span>
                                                <span className="text-[10px] text-gray-400 font-medium">10s</span>

                                                <div className="flex items-center gap-1 bg-gray-100 rounded-md px-2 py-1">
                                                    <span className="text-xs font-semibold text-gray-700">1</span>
                                                    <span className="text-[10px] text-gray-400">+</span>
                                                </div>

                                                <Button size="icon" className="h-7 w-7 rounded-lg bg-black text-white hover:bg-gray-800">
                                                    <ArrowRight size={14} />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
