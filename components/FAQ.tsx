"use client";

import { brand } from "@/app/config/brand";
import { motion } from "framer-motion";

export const FAQ = () => {
    return (
        <section className="bg-white py-24" id="faq">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
                    {/* Left Column - Title */}
                    <div className="lg:col-span-1">
                        <h2 className="text-3xl md:text-4xl font-medium text-black sticky top-24">
                            {brand.content.faq.title}
                        </h2>
                    </div>

                    {/* Right Column - Questions */}
                    <div className="lg:col-span-2 space-y-6">
                        {brand.content.faq.items.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-sm transition-shadow"
                            >
                                <h3 className="text-xl font-medium text-black mb-3">
                                    {item.question}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {item.answer}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
