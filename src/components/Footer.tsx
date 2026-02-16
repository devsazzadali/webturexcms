import Link from "next/link";
import { Facebook, Youtube, Linkedin, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 px-6">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="text-2xl font-bold gradient-text mb-4 inline-block">
                            WebTurex
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-4">
                            আমরা আপনার ই-কমার্স ব্যবসাকে শক্তিশালী করতে আধুনিক ও প্রিমিয়াম ওয়েবসাইট তৈরির সেবা দিয়ে থাকি। রংপুরের সেরা ই-কমার্স সলিউশন পার্টনার।
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">লিঙ্কসমূহ</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">হোম</Link></li>
                            <li><Link href="#services" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">সার্ভিস</Link></li>
                            <li><Link href="#portfolio" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">পোর্টফোলিও</Link></li>
                            <li><Link href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">যোগাযোগ</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">যোগাযোগ</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-blue-600 shrink-0" size={20} />
                                <span className="text-sm text-gray-600 dark:text-gray-400">রংপুর সিটি, রংপুর, বাংলাদেশ</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-blue-600 shrink-0" size={20} />
                                <span className="text-sm text-gray-600 dark:text-gray-400">01618-025374</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MessageCircle className="text-blue-600 shrink-0" size={20} />
                                <span className="text-sm text-gray-600 dark:text-gray-400">WhatsApp (01618-025374)</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">ফলো করুন</h4>
                        <div className="flex gap-4">
                            <Link href="https://www.facebook.com/webturex" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-blue-600 transition-all hover:-translate-y-1">
                                <Facebook size={20} />
                            </Link>
                            <Link href="https://www.youtube.com/@webturex" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-blue-600 transition-all hover:-translate-y-1">
                                <Youtube size={20} />
                            </Link>
                            <Link href="https://www.linkedin.com/company/webturexbd" className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:text-blue-600 transition-all hover:-translate-y-1">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500" suppressHydrationWarning>
                        © {new Date().getFullYear()} WebTurex. সর্বস্বত্ব সংরক্ষিত।
                    </p>
                    <p className="text-sm text-gray-500">
                        ডিজাইন এবং ডেভেলপমেন্ট বাই <span className="font-semibold">WebTurex</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
