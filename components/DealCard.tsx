import { Star, Heart } from 'lucide-react';

export default function DealCard() {
    return (
        <div className="bg-white rounded-[16px] overflow-hidden border border-gray-100 flex flex-col group shadow-sm hover:shadow-md transition-all w-[186px] h-[280px] mx-auto">
            {/* Image Area */}
            <div className="relative h-[130px] w-full bg-gray-200 shrink-0">
                <img
                    src="/hotel.jpg"
                    alt="Sunroof Hotel"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    crossOrigin="anonymous"
                />
                <div className="absolute top-2 left-2 bg-[#E91E63] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    UP TO 50% OFF
                </div>
                <button className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-sm text-gray-400 hover:text-[#E91E63] transition-colors">
                    <Heart className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Content Area */}
            <div className="p-3 flex flex-col flex-1 justify-between">

                <div>
                    <h3 className="font-bold text-gray-900 text-[13px] truncate leading-tight">Sunroof Hotel</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5 mb-1.5">Hinjewadi, Pune</p>

                    <div className="flex items-center gap-1 mb-2.5">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-bold text-gray-900">4.4</span>
                        <span className="text-[10px] text-gray-400">(120)</span>
                    </div>

                    {/* Amenities Pills */}
                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                        <span className="bg-gray-100 text-gray-600 text-[9px] font-medium px-1.5 py-0.5 rounded-md">Wi-Fi</span>
                        <span className="bg-gray-100 text-gray-600 text-[9px] font-medium px-1.5 py-0.5 rounded-md">Pool</span>
                        <span className="bg-gray-100 text-gray-600 text-[9px] font-medium px-1.5 py-0.5 rounded-md">2 Guests</span>
                    </div>
                </div>

                {/* Price & Exact Button Layout */}
                <div className="flex items-center justify-between border-t border-transparent pt-1">
                    <div className="flex flex-col leading-tight">
                        <span className="font-black text-sm text-gray-900">₹2,199</span>
                        <span className="text-[9px] text-gray-400 line-through">₹4,500</span>
                    </div>
                    <button className="bg-[#E91E63] hover:opacity-90 text-white text-[10px] font-bold pt-[6px] pb-[6px] pl-[12px] pr-[12px] rounded-[8px] shadow-sm transition-opacity">
                        Book Now
                    </button>
                </div>

            </div>
        </div>
    );
}