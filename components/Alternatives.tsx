import { brand } from "@/app/config/brand";
import { Check, X } from "lucide-react";

export const Alternatives = () => {
    return (
        <section className="bg-white py-24">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-medium text-black mb-4">
                        {brand.content.alternatives.title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    {brand.content.alternatives.items.map((item, index) => (
                        <div
                            key={index}
                            className={`flex flex-col p-8 rounded-2xl ${item.highlight
                                ? 'bg-white text-black shadow-xl  scale-105 z-10 border border-gray-200'
                                : 'bg-white border-black-200 text-gray-600'
                                }`}
                        >
                            <h3 className={`text-2xl font-bold mb-8 ${item.highlight ? 'text-black' : 'text-black'}`}>
                                {item.title}
                            </h3>
                            <ul className="space-y-4">
                                {item.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-start gap-3">
                                        {item.highlight ? (
                                            <Check className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                        ) : (
                                            <span className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 text-gray-400">–</span>
                                        )}
                                        <span className={item.highlight ? 'font-medium' : ''}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
