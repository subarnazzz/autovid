import { brand } from "@/app/config/brand";
import Image from "next/image";

export const HowItWorks = () => {
    return (
        <section className="bg-white py-24" id="how-it-works">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-medium text-black mb-4">
                        {brand.content.howItWorks.title}
                    </h2>
                </div>

                <div className="flex flex-col gap-24">
                    {brand.content.howItWorks.steps.map((step, index) => (
                        <div key={step.step} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}>

                            {/* Text Content */}
                            <div className="flex-1 space-y-6">
                                <div className="w-8 h-8 rounded-full bg-black text-brand-background flex items-center justify-center text-l font-bold">
                                    {step.step}
                                </div>
                                <h3 className="text-2xl font-medium text-black/80">
                                    {step.title}
                                </h3>
                                <p className="text-black text-md leading-relaxed max-w-lg">
                                    {step.description}
                                </p>
                            </div>

                            {/* Image Content */}
                            <div className="flex-1 w-full">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-text/5">
                                    <Image
                                        src={step.image}
                                        alt={step.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
