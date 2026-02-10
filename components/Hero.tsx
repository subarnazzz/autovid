import { brand } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import { HeroInteractive } from "@/components/HeroInteractive";
import { RequestAccessModal } from "@/components/RequestAccessModal";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative pt-32 pb-40 overflow-hidden min-h-screen flex flex-col">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bgg.jpg"
                    alt="Sky Background"
                    fill
                    priority
                    className="object-cover object-top"
                    quality={100}
                />
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className="container mx-auto px-4 relative z-20 flex flex-col items-center text-center">



                {/* Heading */}
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                    {brand.content.hero.title}
                </h1>

                {/* Subtitle */}
                <p className="text-xl text-gray-800 max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                    {brand.content.hero.subtitle}
                </p>

                {/* CTAs */}
                <div className="flex items-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
                    <RequestAccessModal>
                        <Button size="xl" className="bg-white text-black hover:bg-gray-100 font-semibold h-12 px-8 rounded-full">
                            {brand.content.hero.cta}
                        </Button>
                    </RequestAccessModal>
                    <RequestAccessModal>
                        <Button size="xl" variant="secondary" className="bg-white/50 text-black hover:bg-white/20 h-12 px-8 rounded-full border border-white/5">
                            {brand.content.hero.secondaryCta}
                        </Button>
                    </RequestAccessModal>
                </div>


                <div className="w-full animate-in fade-in zoom-in duration-1000 delay-500">
                    <HeroInteractive />
                </div>
            </div>
        </section>
    );
}
