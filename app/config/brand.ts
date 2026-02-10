export interface BrandConfig {
    name: string;
    description: string;
    url: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
        textSecondary: string;
    };
    fonts: {
        body: string;
        heading: string;
    };
    links: {
        nav: { label: string; href: string }[];
        legal: { label: string; href: string }[];
        social: { platform: string; url: string }[];
    };
    content: {
        hero: {
            title: string;
            subtitle: string;
            cta: string;
            secondaryCta: string;
        };
        features: {
            title: string;
            items: { title: string; description: string; icon?: string }[];
        };
        videoShowcase: {
            title: string;
            items: { id: number; reference: string; generated: string; label: string }[];
        };
        howItWorks: {
            title: string;
            steps: { step: number; title: string; description: string; image: string }[];
        };
        alternatives: {
            title: string;
            items: { title: string; features: string[]; highlight?: boolean }[];
        };
        pricing: {
            title: string;
            subtitle: string;
            plans: { name: string; description: string; price?: string; cta: string; features: string[]; highlight?: boolean }[];
        };
        faq: {
            title: string;
            items: { question: string; answer: string }[];
        };
        footer: {
            copyright: string;
            columns: { title: string; links: { label: string; href: string }[] }[];
            social: { platform: string; url: string; icon: string }[];
        };
    };
}

export const brand: BrandConfig = {
    name: "AutoVids",
    description: "Your short-form AI content engine",
    url: "https://autovids.online",
    colors: {
        primary: "#0f52ba", // Sapphire Blue - adjusted for the dark theme
        secondary: "#6a0dad", // Purple - for gradients
        accent: "#ffffff",
        background: "#0a0a0a", // Almost black
        text: "#ffffff",
        textSecondary: "#a1a1aa", // Zinc 400
    },
    fonts: {
        body: "var(--font-inter)",
        heading: "var(--font-inter)",
    },
    links: {
        nav: [
            { label: "Discord", href: "#" },
        ],
        legal: [
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms of Service", href: "/terms-of-service" },
        ],
        social: [],
    },
    content: {
        hero: {
            title: "Your short-form AI content engine",
            subtitle: "Create organic content and paid ads using AI so you can focus on building.",
            cta: "Request Access",
            secondaryCta: "Join Waitlist",
        },
        features: {
            title: "Features",
            items: [
                { title: "AI UGC", description: "Generate UGC videos with AI avatars." },
                { title: "Product Launch", description: "Create standout product launch videos." },
                { title: "Chat", description: "Interact with your AI video assistant." },
            ],
        },
        videoShowcase: {
            title: "Create any video + slideshow",
            items: [
                { id: 1, reference: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop", generated: "https://cdn.coverr.co/videos/coverr-a-woman-recording-herself-with-a-phone-8575/1080p.mp4", label: "Reference" },
                { id: 2, reference: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop", generated: "https://cdn.coverr.co/videos/coverr-girl-taking-selfie-video-in-mirror-4679/1080p.mp4", label: "Portrait" },
                { id: 3, reference: "https://images.unsplash.com/photo-1512353087810-25dfcd100962?q=80&w=1000&auto=format&fit=crop", generated: "https://cdn.coverr.co/videos/coverr-applying-face-cream-6415/1080p.mp4", label: "Skin Care" },
                { id: 4, reference: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop", generated: "https://cdn.coverr.co/videos/coverr-model-posing-for-a-photoshoot-2432/1080p.mp4", label: "Fashion" },
                { id: 5, reference: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1000&auto=format&fit=crop", generated: "https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-keyboard-4568/1080p.mp4", label: "Tech" },
            ]
        },
        howItWorks: {
            title: "How it works",
            steps: [
                {
                    step: 1,
                    title: "Research",
                    description: "Discover viral trends and winning content formats with our brainstorm tools. Analyze what's working and plan your content strategy.",
                    image: "/hiw1.webp"
                },
                {
                    step: 2,
                    title: "Create",
                    description: "Generate AI-powered UGC videos with realistic avatars, voices, and scripts. Create authentic content without filming.",
                    image: "/hiw2.webp"
                },
                {
                    step: 3,
                    title: "Clone",
                    description: "Replicate any viral video style with our video editor. Match the look, feel, and format of top-performing content.",
                    image: "/hiw3.webp"
                }
            ]
        },
        alternatives: {
            title: "Alternatives are expensive and painful",
            items: [
                {
                    title: "Agencies",
                    features: [
                        "$5k+ per month",
                        "Endless retakes and reshoots",
                        "Weeks of turnaround time",
                        "Coordination headaches"
                    ]
                },
                {
                    title: "With AutoVids",
                    highlight: true,
                    features: [
                        "Clone any viral video in minutes",
                        "Scalable AI personas, no talent needed",
                        "10x faster at a fraction of the cost"
                    ]
                },
                {
                    title: "UGC Creators",
                    features: [
                        "$500+ per video",
                        "Long revision cycles",
                        "Inconsistent quality",
                        "Can't scale with demand"
                    ]
                }
            ]
        },
        pricing: {
            title: "Flexible pricing plans",
            subtitle: "Access 100+ reference videos, static templates, and AI tools to create professional short-form content.",
            plans: [
                {
                    name: "Business",
                    description: "Everything you need to create professional short-form videos.",
                    cta: "Get Started",
                    features: [
                        "100+ professional templates",
                        "Visual canvas editor",
                        "AI voices and avatars",
                        "Export to any format"
                    ]
                },
                {
                    name: "Enterprise",
                    description: "Custom creative solutions for brands and agencies.",
                    cta: "Book a Call",
                    highlight: true,
                    features: [
                        "Everything in Business",
                        "Custom template creation",
                        "Brand kit and asset library",
                        "Dedicated support"
                    ]
                }
            ]
        },
        faq: {
            title: "Frequently asked questions",
            items: [
                {
                    question: "What is AutoVids?",
                    answer: "AutoVids is an AI-powered platform for creating short-form video content that allows you to make videos in minutes through cloning references."
                },
                {
                    question: "How does it work?",
                    answer: "Sign up, upload your brand assets, and start creating. Use AI to generate scripts, clone viral styles, create UGC content, and export videos ready for TikTok, Reels, and Shorts."
                },
                {
                    question: "What types of videos can I create?",
                    answer: "Slideshows, UGC style videos, product ads, explainers, dialogue videos, talking head content, and more. All optimized for vertical short-form platforms."
                },
                {
                    question: "How is this different from hiring an agency?",
                    answer: "You're in full control with no waiting for revisions, no retainers, and no middlemen. It's 10x faster and significantly more affordable."
                },
                {
                    question: "What do I need to get started?",
                    answer: "Just your brand assets like logos and product images. The platform provides AI-generated visuals, voiceovers, and everything else you need to create videos."
                },
                {
                    question: "Can I use my own footage?",
                    answer: "Yes, you can upload your own clips and images to use in your projects alongside our AI-generated content."
                },
                {
                    question: "Is there a free trial?",
                    answer: "Yes, you can request access to try out the platform and see how it fits your workflow before committing to a plan."
                },
                {
                    question: "Do I need video editing skills?",
                    answer: "No, AutoVids is designed to be user-friendly. Our AI handles the heavy lifting, so you can focus on the creative direction."
                },
                {
                    question: "Can I export to other platforms?",
                    answer: "AbsolutePath! You can download your videos and upload them to any platform you choose, including Instagram, TikTok, YouTube, and LinkedIn."
                },
                {
                    question: "How much does it cost?",
                    answer: "We offer flexible pricing options to suit different needs. Check out our pricing section for more details on our Business and Enterprise plans."
                }
            ]
        },
        footer: {
            copyright: `© 2025 AutoVids. All rights reserved.`,
            columns: [
                {
                    title: "Features",
                    links: [
                        { label: "100+ Video Templates", href: "#" },
                        { label: "Canvas Editor", href: "#" },
                        { label: "AI Voice Generator", href: "#" },
                        { label: "Talking Head Creator", href: "#" },
                        { label: "Slideshow Builder", href: "#" },
                        { label: "UGC Video Maker", href: "#" },
                        { label: "Template Customization", href: "#" },
                        { label: "Multi-Format Export", href: "#" },
                        { label: "Asset Library", href: "#" },
                        { label: "Brand Kit Support", href: "#" },
                    ]
                },
                {
                    title: "Industries",
                    links: [
                        { label: "E-Commerce", href: "#" },
                        { label: "SaaS", href: "#" },
                        { label: "Direct-to-Consumer", href: "#" },
                        { label: "Dropshipping", href: "#" },
                        { label: "Marketing Agencies", href: "#" },
                        { label: "Content Creators", href: "#" },
                        { label: "Beauty & Skincare", href: "#" },
                        { label: "Food & Beverage", href: "#" },
                        { label: "Fashion", href: "#" },
                        { label: "Tech Startups", href: "#" },
                    ]
                },
                {
                    title: "Solutions",
                    links: [
                        { label: "UGC Video Creator", href: "#" },
                        { label: "Instagram Reels Maker", href: "#" },
                        { label: "YouTube Shorts Creator", href: "#" },
                        { label: "TikTok Video Editor", href: "#" },
                        { label: "Product Ad Videos", href: "#" },
                        { label: "Slideshow Creator", href: "#" },
                        { label: "AI Video Templates", href: "#" },
                        { label: "Social Media Ads", href: "#" },
                        { label: "Short-Form Video Studio", href: "#" },
                    ]
                },
                {
                    title: "Resources",
                    links: [
                        { label: "Terms & Conditions", href: "/terms-of-service" },
                        { label: "Privacy Policy", href: "/privacy-policy" },
                        { label: "Templates Library", href: "#" },
                        { label: "Discord Community", href: "#" },
                    ]
                }
            ],
            social: []
        },
    },
};