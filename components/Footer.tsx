import { Send, ChevronRight, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#4a1469] text-white pt-16 pb-0 relative overflow-hidden">

            {/* Container exactly max 1280px, padding 32px, gap 48px */}
            <div className="max-w-[1280px] mx-auto px-[32px] gap-[48px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-12 relative z-10">

                {/* Column 1 */}
                <div>
                    <div className="flex flex-col leading-none mb-6">
                        <span className="font-black text-white text-2xl tracking-tight">Last</span>
                        <span className="font-black text-white text-2xl tracking-tight">Minutes</span>
                        <span className="font-black text-white text-2xl tracking-tight">Deal.</span>
                    </div>
                    <p className="text-xs text-purple-200 mb-8 leading-relaxed">
                        Premium curated journeys for the spontaneous traveler. Discover hidden gems and luxury deals in real-time.
                    </p>
                    <div className="bg-[#310c47] border border-purple-500/30 p-4 rounded-xl flex items-center gap-4 shadow-inner">
                        <div className="text-3xl">🏨</div>
                        <div>
                            <h5 className="font-bold text-sm text-white">Save More Tonight</h5>
                            <p className="text-[10px] text-purple-300 mt-1">Great stays. Bigger savings. Only on Last Minutes Deal.</p>
                        </div>
                    </div>
                </div>

                {/* Column 2 */}
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-wider text-white">Quick Links</h4>
                    <ul className="space-y-4 text-xs font-medium text-purple-200">
                        {['About Us', 'How It Works', 'Help Center', 'Careers', 'Terms of Service', 'Privacy Policy'].map(link => (
                            <li key={link}>
                                <a href="#" className="flex items-center justify-between hover:text-pink-400 group transition-colors">
                                    {link} <ChevronRight className="w-3 h-3 text-purple-400 group-hover:text-pink-400" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h4 className="font-bold text-sm mb-6 uppercase tracking-wider text-white">Support</h4>
                    <ul className="space-y-4 text-xs font-medium text-purple-200 mb-8">
                        {['Booking Guide', 'Cancellation Policy', 'Payment Options', 'Contact Us', 'FAQ'].map(link => (
                            <li key={link}>
                                <a href="#" className="flex items-center justify-between hover:text-pink-400 group transition-colors">
                                    {link} <ChevronRight className="w-3 h-3 text-purple-400 group-hover:text-pink-400" />
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="bg-[#5c247e] rounded-xl p-4 flex items-center gap-3">
                        <div className="bg-white p-2 rounded-full text-[#4a1469]">
                            <Phone className="w-4 h-4 fill-current" />
                        </div>
                        <div>
                            <p className="text-[10px] text-purple-200">Need Help? Call Us</p>
                            <p className="font-bold text-sm text-white">+91 98765 43210</p>
                        </div>
                    </div>
                </div>

                {/* Column 4 */}
                <div className="flex flex-col justify-between h-full">
                    <div>
                        <h4 className="font-bold text-sm mb-4 uppercase tracking-wider text-white">Newsletter</h4>
                        <p className="text-xs text-purple-200 mb-4">Get recent news and updates on best last-minute deals.</p>

                        <div className="relative bg-white rounded-lg p-1.5 flex items-center">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="bg-transparent text-sm text-gray-900 px-3 py-2 outline-none w-full"
                            />
                            <button className="bg-pink-600 hover:bg-pink-700 p-2.5 rounded-md transition-colors text-white absolute right-1.5">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                        <p className="text-[10px] text-purple-300 mt-3">No spam. Unsubscribe anytime.</p>
                    </div>

                    <div className="mt-8 flex items-end justify-end gap-1 h-16 opacity-70">
                        <div className="w-6 h-8 bg-pink-500/40"></div>
                        <div className="w-6 h-12 bg-pink-500/50"></div>
                        <div className="w-8 h-16 bg-pink-500/60"></div>
                        <div className="w-6 h-10 bg-pink-500/40"></div>
                        <div className="w-6 h-6 bg-pink-500/30"></div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar: Fixed for Mobile (flex-col by default, md:flex-row for desktop) */}
            <div className="max-w-[1280px] mx-auto h-auto md:h-[67px] pt-[32px] px-[16px] pb-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">

                {/* Left: Connect With Us */}
                <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4 text-xs text-purple-300">
                    <span>Connect With Us</span>
                    <div className="flex items-center gap-3">
                        <a href="#" className="hover:text-white transition-colors" aria-label="Facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-3.5 h-3.5">
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                        </a>
                        <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                        </a>
                        <a href="#" className="hover:text-white transition-colors" aria-label="Twitter">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-3.5 h-3.5">
                                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Center: We Accept (Added flex-wrap for mobile) */}
                <div className="flex items-center justify-center flex-wrap gap-1.5 w-full md:w-auto md:max-w-[347px]">
                    <span className="text-[10px] text-purple-300 mr-1 w-full md:w-auto text-center md:text-left mb-1 md:mb-0">We Accept</span>
                    <div className="bg-white px-1.5 py-0.5 rounded-[3px] flex items-center justify-center">
                        <span className="text-[#1A1F71] font-black text-[8px]">VISA</span>
                    </div>
                    <div className="bg-white px-1.5 py-0.5 rounded-[3px] flex items-center justify-center">
                        <span className="text-[#EB001B] font-black text-[8px]">mastercard</span>
                    </div>
                    <div className="bg-white px-1.5 py-0.5 rounded-[3px] flex items-center justify-center">
                        <span className="text-[#016FD0] font-black text-[8px]">AMEX</span>
                    </div>
                    <div className="bg-white px-1.5 py-0.5 rounded-[3px] flex items-center justify-center">
                        <span className="text-gray-800 font-black text-[8px]">UPI</span>
                    </div>
                    <div className="bg-white px-1.5 py-0.5 rounded-[3px] flex items-center justify-center">
                        <span className="text-gray-800 font-black text-[8px]">NET BANKING</span>
                    </div>
                </div>

                {/* Right: Security Badge */}
                <div className="flex items-center justify-center gap-2 w-full md:w-[206px]">
                    <div className="bg-green-500 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex flex-col justify-center leading-tight text-left">
                        <span className="text-white font-bold text-[10px]">Your data is safe with us.</span>
                        <span className="text-purple-300 text-[9px]">100% Secure Payments</span>
                    </div>
                </div>

            </div>
        </footer>
    );
}