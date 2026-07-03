import { Flame, User, Users, Store } from 'lucide-react';

export default function LiveActivity() {
    return (
        <div className="bg-white py-6 overflow-hidden flex items-center w-full">
            {/* Exact 1176x64 box with 1.5px border and 16px vertical padding */}
            <div className="mx-auto max-w-[1176px] w-full h-[64px] bg-[#FBF9FE] border-[1.5px] border-[#F0F0F0] rounded-[12px] py-[16px] px-6 flex items-center overflow-hidden">

                {/* Title Tag */}
                <div className="flex items-center gap-2 pr-6 border-r border-gray-200 z-10">
                    <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
                    <span className="font-bold text-sm text-gray-900 whitespace-nowrap">Live Activity</span>
                </div>

                {/* Marquee Ticker */}
                <div className="flex-1 overflow-hidden ml-6 relative h-full flex items-center">
                    <div className="animate-marquee flex gap-12 text-sm text-gray-600 font-medium absolute whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-emerald-600" /> Someone booked a villa in Lonavala 2 mins ago
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-pink-500" /> Couple booked a room in Pune 5 mins ago
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-orange-500" /> Family booked a stay in Lonavala 9 mins ago
                        </div>
                        <div className="flex items-center gap-2">
                            <Store className="w-4 h-4 text-purple-600" /> 12 Rooms sold today
                        </div>
                        {/* Duplicate for infinite loop */}
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-emerald-600" /> Someone booked a villa in Lonavala 2 mins ago
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}