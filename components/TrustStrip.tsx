import { ShieldCheck, Zap, Headphones, Tag } from 'lucide-react';

export default function TrustStrip() {
    const features = [
        { icon: ShieldCheck, title: "Verified Properties", desc: "Handpicked stays you can trust" },
        { icon: Zap, title: "Instant Confirmation", desc: "Book in seconds & get confirmed" },
        { icon: Headphones, title: "24/7 Customer Support", desc: "We're here anytime you need us" },
        { icon: Tag, title: "Best Last-Minute Deals", desc: "Save up to 70% on stays today!" },
    ];

    return (
        <div className="bg-white border-b border-gray-100 py-6">
            <div className="max-w-[1400px] mx-auto px-4 flex flex-wrap justify-between gap-6">
                {features.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div className="text-purple-700">
                            <item.icon className="w-8 h-8" strokeWidth={1.5} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                            <p className="text-xs text-gray-500">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}