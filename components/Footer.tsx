import { brand } from "@/app/config/brand";
import Link from "next/link";
import { Linkedin, Twitter, MessageSquare } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-black text-white relative overflow-hidden pt-24 pb-12">
            <div className="container mx-auto px-4 max-w-7xl relative z-10">



                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-32">
                    {brand.content.footer.columns.map((column, index) => (
                        <div key={index}>
                            <h4 className="text-lg font-medium mb-6 text-white">{column.title}</h4>
                            <ul className="space-y-4">
                                {column.links.map((link, lIndex) => (
                                    <li key={lIndex}>
                                        {(() => {
                                            const isLegal = link.href === '/privacy-policy' || link.href === '/terms-of-service';
                                            return isLegal ? (
                                                <Link
                                                    href={link.href}
                                                    className="text-gray-400 hover:text-white transition-colors text-sm"
                                                >
                                                    {link.label}
                                                </Link>
                                            ) : (
                                                <span className="text-gray-400 text-sm cursor-default">
                                                    {link.label}
                                                </span>
                                            );
                                        })()}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
                    {brand.content.footer.social && brand.content.footer.social.length > 0 && (
                        <div className="flex gap-6 mb-4 md:mb-0">
                            {brand.content.footer.social.map((social, index) => {
                                const Icon = social.platform === 'LinkedIn' ? Linkedin :
                                    social.platform === 'Twitter' ? Twitter : MessageSquare;
                                return (
                                    <a
                                        key={index}
                                        href={social.url}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                    )}
                    <div className="text-gray-500 text-sm">
                        {brand.content.footer.copyright}
                    </div>
                </div>
            </div>

            {/* Watermark Logo */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-full pointer-events-none select-none overflow-hidden flex justify-center opacity-10">
                <span className="text-[25vw] font-bold leading-none tracking-tighter text-white whitespace-nowrap">
                    {brand.name}
                </span>
            </div>
        </footer>
    );
};
