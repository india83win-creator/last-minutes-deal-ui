import { Building2, BookOpen, Tag, ShieldCheck, MapPin, Calendar, Users, ChevronDown } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative w-full min-h-[600px] h-auto py-20 lg:py-0 flex items-center justify-center overflow-hidden">

            <img
                src="./background hotel.png"
                alt="Resort Background"
                className="absolute inset-0 w-full h-full object-cover z-0"
                crossOrigin="anonymous"
            />

            <div className="absolute inset-0 bg-black/40 z-0"></div>

            <div className="relative z-10 w-full flex flex-col items-center mt-4 px-4">

                <div className="pb-[16px] text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                        Live Last-Minute Deals <br />
                        in <span className="text-pink-500">Pune & Lonavala</span>
                    </h1>
                    <p className="mt-4 text-white text-sm md:text-lg font-medium drop-shadow-md">
                        Hotels • Villas • Camping | Book Today, Stay Today
                    </p>
                </div>

                {/* Stats Row */}
                <div className="w-full max-w-[896px] pb-[48px] flex flex-wrap justify-center gap-4 mt-6">
                    {[
                        { icon: Building2, text: "77+\nProperties" },
                        { icon: BookOpen, text: "4,000+\nBookings" },
                        { icon: Tag, text: "Up to 70%\nSavings" },
                        { icon: ShieldCheck, text: "Instant\nConfirmation" }
                    ].map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-black/60 backdrop-blur-md border border-white/10 text-white py-2 px-5 rounded-xl shadow-lg">
                            <div className="bg-white/20 p-2 rounded-lg"><stat.icon className="w-5 h-5" /></div>
                            <span className="text-xs font-semibold whitespace-pre-line leading-tight">{stat.text}</span>
                        </div>
                    ))}
                </div>

                {/* Search Widget */}
                <div className="bg-white rounded-[16px] shadow-2xl p-6 md:p-[32px] gap-4 md:gap-[24px] flex flex-col md:flex-row items-center w-full max-w-[1024px] md:h-[120px]">

                    <div className="flex-1 flex flex-col h-full justify-center border-b md:border-b-0 md:border-r border-gray-200 w-full pb-4 md:pb-0 hover:bg-gray-50 transition-colors cursor-pointer pr-4">
                        <span className="text-[11px] text-gray-500 font-bold mb-1 uppercase tracking-wider">Where are you going?</span>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                                <MapPin className="w-4 h-4 text-gray-400" /> Pune & Lonavala
                            </div>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col h-full justify-center border-b md:border-b-0 md:border-r border-gray-200 w-full py-4 md:py-0 hover:bg-gray-50 transition-colors cursor-pointer px-2">
                        <span className="text-[11px] text-gray-500 font-bold mb-1 uppercase tracking-wider">Check-in</span>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                                <Calendar className="w-4 h-4 text-gray-400" /> Today
                            </div>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col h-full justify-center border-b md:border-b-0 md:border-r border-gray-200 w-full py-4 md:py-0 hover:bg-gray-50 transition-colors cursor-pointer px-2">
                        <span className="text-[11px] text-gray-500 font-bold mb-1 uppercase tracking-wider">Check-out</span>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                                <Calendar className="w-4 h-4 text-gray-400" /> Today
                            </div>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col h-full justify-center w-full py-4 md:py-0 hover:bg-gray-50 transition-colors cursor-pointer px-2">
                        <span className="text-[11px] text-gray-500 font-bold mb-1 uppercase tracking-wider">Guests & Rooms</span>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                                <Users className="w-4 h-4 text-gray-400" /> 2 Guests, 1 Room
                            </div>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <button className="w-full md:w-auto h-[48px] md:h-full bg-pink-600 hover:bg-pink-700 text-white font-bold px-[48px] rounded-xl transition-colors shadow-md flex items-center justify-center mt-4 md:mt-0">
                        Search Deals
                    </button>
                </div>
            </div>
        </section>
    );
}