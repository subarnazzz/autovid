import { brand } from "@/app/config/brand";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export const Pricing = () => {
    return (
        <section className="bg-white py-24 mb-12">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-medium text-black">
                        {brand.content.pricing.title}
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        {brand.content.pricing.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
                    {brand.content.pricing.plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`p-8 rounded-3xl flex flex-col h-full border hover:-translate-y-1 transition-all duration-200  ${plan.highlight
                                ? 'bg-[#1a1a1a] border-white/10 text-white'
                                : 'bg-white border-gray-200 text-black shadow-sm'
                                }`}
                        >
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                                <p className={plan.highlight ? 'text-gray-400' : 'text-gray-600'}>
                                    {plan.description}
                                </p>
                            </div>

                            <Button
                                className={`w-full py-6 rounded-full text-lg mb-8 group ${plan.highlight
                                    ? 'bg-white text-black hover:bg-gray-100'
                                    : 'bg-black text-white hover:bg-gray-900'
                                    }`}
                                asChild
                            >
                                <Link href="#">
                                    {plan.cta}
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Button>

                            <div className="mt-auto">
                                <ul className="space-y-4">
                                    {plan.features.map((feature, fIndex) => (
                                        <li key={fIndex} className="flex items-start gap-3">
                                            <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlight ? 'text-white' : 'text-black'
                                                }`} />
                                            <span className={plan.highlight ? 'text-gray-300' : 'text-gray-700'}>
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
