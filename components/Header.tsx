import { Search, MapPin, Heart, Bell, User, Home, Building, Utensils } from 'lucide-react';

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-[#F3F4F6]">
            <div className="max-w-[1280px] mx-auto px-4 h-[65px] flex items-center justify-between">

                {/* Logo */}
                <div className="font-black text-[18px] leading-[18px] tracking-tight">
                    <div className="text-gray-900">Last</div>
                    <div className="text-pink-600">Minutes</div>
                    <div className="text-gray-900">Deal</div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 h-full">
                    <a href="#" className="flex items-center gap-2 text-pink-600 font-bold border-b-2 border-pink-600 h-full">
                        <Home className="w-4 h-4" /> Home
                    </a>
                    <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium h-full">
                        <Building className="w-4 h-4" /> Stay
                    </a>
                    <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium h-full">
                        <Utensils className="w-4 h-4" /> Buffet
                    </a>
                </nav>

                {/* Location & Search Pill */}
                <div className="hidden lg:flex items-center bg-gray-50 rounded-full border border-gray-200 h-10 w-[400px] overflow-hidden">
                    <div className="flex items-center gap-2 px-4 border-r border-gray-300 h-full bg-white">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-700 font-medium whitespace-nowrap">Pune & Lonavala</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 w-full h-full bg-white">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search properties or locations"
                            className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
                        />
                    </div>
                </div>

                {/* User Actions */}
                <div className="flex items-center gap-5 text-gray-600">
                    <button className="hover:text-pink-600 transition-colors"><Heart className="w-5 h-5" /></button>
                    <button className="hover:text-pink-600 transition-colors"><Bell className="w-5 h-5" /></button>
                    <button className="hover:text-pink-600 bg-gray-50 border border-gray-200 p-2 rounded-full transition-colors"><User className="w-5 h-5" /></button>
                </div>
            </div>
        </header>
    );
}