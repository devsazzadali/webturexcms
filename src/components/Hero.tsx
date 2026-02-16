"use client";

import { motion } from "framer-motion";
import { MessageCircle, Rocket, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/3 bg-blue-500/10 blur-[100px] rounded-full" />
            <div className="absolute bottom-0 left-0 -z-10 w-1/4 h-1/4 bg-indigo-500/10 blur-[100px] rounded-full" />

            <div className="container mx-auto">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-8 border border-blue-100 dark:border-blue-800"
                    >
                        <ShieldCheck size={16} />
                        <span>১০০% প্রফেশনাল ই-কমার্স সলিউশন</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-7xl font-bold leading-tight mb-8"
                    >
                        আপনার ই-কমার্স ব্যবসার <br />
                        <span className="gradient-text">সফল যাত্রা শুরু হোক</span> <br />
                        ওয়েবটিউরেক্স এর সাথে
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
                    >
                        আমরা তৈরি করি আধুনিক, দ্রুত এবং বিক্রয়-বান্ধব ই-কমার্স ওয়েবসাইট যা আপনার ব্যবসাকে নিয়ে যাবে এক নতুন উচ্চতায়। প্রিমিয়াম ডিজাইন ও সেরা পারফরম্যান্স নিশ্চিত করাই আমাদের লক্ষ্য।
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-col md:flex-row gap-6 justify-center"
                    >
                        <Link
                            href="#contact"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 flex items-center justify-center gap-2 premium-shadow"
                        >
                            প্রজেক্ট শুরু করুন
                            <ArrowRight size={20} />
                        </Link>
                        <Link
                            href="https://wa.me/8801618025374"
                            target="_blank"
                            className="glass px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={20} />
                            WhatsApp Now
                        </Link>
                    </motion.div>

                    {/* Stats/Trust */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 dark:border-gray-800 pt-12"
                    >
                        <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">৫০+</div>
                            <div className="text-sm text-gray-500">সফল প্রজেক্ট</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">৯৯%</div>
                            <div className="text-sm text-gray-500">হ্যাপি ক্লায়েন্ট</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">১২/৭</div>
                            <div className="text-sm text-gray-500">বিশেষজ্ঞ সাপোর্ট</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">৭+</div>
                            <div className="text-sm text-gray-500">অভিজ্ঞতা (বছর)</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
