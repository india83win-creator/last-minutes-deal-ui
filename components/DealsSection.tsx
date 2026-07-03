import DealCard from './DealCard';
import { Building2, Utensils } from 'lucide-react';

export default function DealsSection() {
    return (
        <section className="py-12 max-w-[1280px] mx-auto px-4 sm:px-[32px] w-full bg-white">

            <div className="flex justify-center mb-10">
                <div className="flex gap-4">
                    <button className="bg-pink-50 border border-pink-100 flex items-center justify-center gap-3 w-[228px] h-[72px] rounded-[12px] px-[16px]">
                        <div className="bg-white p-2 rounded-lg text-pink-500 shadow-sm"><Building2 className="w-5 h-5" /></div>
                        <div className="text-left">
                            <div className="font-bold text-gray-900 text-sm">Stay</div>
                            <div className="text-xs text-gray-500">Hotels & Villas</div>
                        </div>
                    </button>
                    <button className="bg-gray-50 border border-gray-100 hover:bg-gray-100 flex items-center justify-center gap-3 w-[228px] h-[72px] rounded-[12px] px-[16px] transition-colors">
                        <div className="bg-white p-2 rounded-lg text-pink-500 shadow-sm"><Utensils className="w-5 h-5" /></div>
                        <div className="text-left">
                            <div className="font-bold text-gray-900 text-sm">Buffet</div>
                            <div className="text-xs text-gray-500">Buffet Deals</div>
                        </div>
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-end mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        🔥 Live Deals Near You
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">Book now, Check-in today.</p>
                </div>
                <a href="#" className="text-pink-600 font-bold text-sm hover:underline">View all deals {'>'}</a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-[32px] justify-items-center">
                {Array.from({ length: 18 }).map((_, i) => (
                    <DealCard key={i} />
                ))}
            </div>
        </section>
    );
}