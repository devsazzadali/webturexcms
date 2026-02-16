"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { DollarSign, Briefcase, RefreshCcw } from "lucide-react";

export default function PriceConvert() {
    const [usd, setUsd] = useState("");
    const rate = 120; // Example rate

    return (
        <main className="min-h-screen">
            <Header />
            <div className="pt-40 pb-20 px-6">
                <div className="container mx-auto max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass p-12 rounded-[40px] text-center"
                    >
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <DollarSign size={32} />
                        </div>
                        <h1 className="text-3xl font-bold mb-4">কারেন্সি কনভার্টার</h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-12">
                            আপনার ই-কমার্স প্রডাক্টের দাম USD থেকে BDT-তে কনভার্ট করুন দ্রুত।
                        </p>

                        <div className="space-y-6 text-left">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">USD এ দাম দিন</label>
                                <input
                                    type="number"
                                    value={usd}
                                    onChange={(e) => setUsd(e.target.value)}
                                    placeholder="যেমন: $10"
                                    className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                />
                            </div>

                            <div className="flex justify-center py-4">
                                <RefreshCcw size={24} className="text-gray-300" />
                            </div>

                            <div className="p-8 bg-blue-600 rounded-3xl text-white text-center">
                                <p className="text-sm opacity-80 mb-2">BDT-তে দাম</p>
                                <p className="text-4xl font-black">৳ {(parseFloat(usd) || 0) * rate}</p>
                                <p className="text-[10px] mt-4 opacity-60">* আনুমানিক রেট $১ = ৳{rate}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
