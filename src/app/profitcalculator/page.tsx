"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calculator,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Package,
    Truck,
    Tag,
    Info,
    ArrowRight,
    RefreshCcw,
    Zap,
    TrendingUp as ProfitIcon
} from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProfitCalculator() {
    const [currency, setCurrency] = useState("৳");
    const [pricing, setPricing] = useState({
        buyingCost: 0,
        packagingCost: 0,
        deliveryCharge: 0,
        sellingPrice: 0,
        platformFee: 0,
        adsCost: 0
    });

    const [results, setResults] = useState({
        totalCost: 0,
        grossRevenue: 0,
        netProfit: 0,
        profitPercentage: 0,
        status: "neutral" // profit, loss, neutral
    });

    useEffect(() => {
        calculateProfit();
    }, [pricing, currency]);

    const calculateProfit = () => {
        const { buyingCost, packagingCost, deliveryCharge, sellingPrice, platformFee, adsCost } = pricing;

        // Total Product Cost
        const totalProductCost = Number(buyingCost) + Number(packagingCost) + Number(deliveryCharge);

        // Platform Fee in Amount
        const platformFeeAmount = (Number(sellingPrice) * Number(platformFee)) / 100;

        // Total Transaction Related Costs
        const totalCost = totalProductCost + platformFeeAmount + Number(adsCost);

        // Revenue
        const grossRevenue = Number(sellingPrice);

        // Net Profit
        const netProfit = grossRevenue - totalCost;

        // Percentage
        const profitPercentage = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;

        let status = "neutral";
        if (netProfit > 0) status = "profit";
        else if (netProfit < 0) status = "loss";

        setResults({
            totalCost,
            grossRevenue,
            netProfit,
            profitPercentage,
            status
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPricing(prev => ({ ...prev, [name]: value }));
    };

    const formatCurrency = (amount: number) => {
        return amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-[#020617] text-gray-900 dark:text-gray-100 font-hind">
            <Header />

            <div className="pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-5xl">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-bold mb-6"
                        >
                            <Zap size={16} /> 100% Free Tool
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-bold mb-6"
                        >
                            WebTurex <span className="gradient-text">Ecommerce Profit Calculator</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                        >
                            আপনার ই-কমার্স ব্যবসার প্রতিটি অর্ডারে কত লভ্যাংশ বা ক্ষতি হচ্ছে তা খুব সহজে হিসাব করুন। কোনো সাইন-আপ বা লগইন ছাড়াই।
                        </motion.p>
                    </div>

                    {/* Calculator Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Input Inputs */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Currency Selector */}
                            <div className="glass p-6 rounded-3xl flex justify-between items-center">
                                <div className="font-bold flex items-center gap-2">
                                    <Calculator className="text-blue-600" size={20} /> কারেন্সি সিলেক্ট করুন
                                </div>
                                <div className="flex gap-2">
                                    {["৳", "$"].map((curr) => (
                                        <button
                                            key={curr}
                                            onClick={() => setCurrency(curr)}
                                            className={`px-6 py-2 rounded-xl font-bold transition-all ${currency === curr
                                                ? "bg-blue-600 text-white"
                                                : "bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700"
                                                }`}
                                        >
                                            {curr === "৳" ? "৳ BDT" : "$ USD"}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Product Details Section */}
                            <div className="glass p-8 rounded-[40px] space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2 text-blue-600">
                                    <Package size={22} /> পন্যের খরচ (Product Cost Details)
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">পন্যের ক্রয়মূল্য (Buying Cost)*</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">{currency}</span>
                                            <input
                                                type="number"
                                                name="buyingCost"
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 p-4 pl-10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">প্যাকেজিং খরচ (Packaging Cost)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">{currency}</span>
                                            <input
                                                type="number"
                                                name="packagingCost"
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 p-4 pl-10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-semibold">ডেলিভারি চার্জ (Delivery Charge)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">{currency}</span>
                                            <input
                                                type="number"
                                                name="deliveryCharge"
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 p-4 pl-10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Selling Details Section */}
                            <div className="glass p-8 rounded-[40px] space-y-6">
                                <h3 className="text-xl font-bold flex items-center gap-2 text-orange-600">
                                    <Tag size={22} /> বিক্রয়ের বিবরন (Selling Details)
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">বিক্রয়মূল্য (Selling Price)*</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">{currency}</span>
                                            <input
                                                type="number"
                                                name="sellingPrice"
                                                onChange={handleChange}
                                                className="w-full bg-orange-50/50 dark:bg-orange-900/10 p-4 pl-10 rounded-2xl outline-none focus:ring-2 focus:ring-orange-600 transition-all font-bold border border-orange-200/50"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold">প্ল্যাটফর্ম ফি (Platform Fee %)</label>
                                        <div className="relative">
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">%</span>
                                            <input
                                                type="number"
                                                name="platformFee"
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                                placeholder="0"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-semibold">ফেসবুক / অ্যাডস খরচ (Ads Cost per order)</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">{currency}</span>
                                            <input
                                                type="number"
                                                name="adsCost"
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 dark:bg-gray-900/50 p-4 pl-10 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                        <p className="text-[10px] text-gray-500 font-medium">* একটি অর্ডার পেতে গড়ে আপনার কত টাকা বিজ্ঞাপন খরচ হচ্ছে</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Results Section */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-32 space-y-6">

                                {/* Main Profit Card */}
                                <div className={`glass p-8 rounded-[40px] border-2 transition-all duration-500 ${results.status === "profit" ? "border-green-500/50 shadow-lg shadow-green-500/10" :
                                    results.status === "loss" ? "border-red-500/50 shadow-lg shadow-red-500/10" :
                                        "border-white/20"
                                    }`}>
                                    <div className="text-center space-y-4">
                                        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-500 ${results.status === "profit" ? "bg-green-100 dark:bg-green-900/30 text-green-600" :
                                            results.status === "loss" ? "bg-red-100 dark:bg-red-900/30 text-red-600" :
                                                "bg-gray-100 dark:bg-gray-800 text-gray-500"
                                            }`}>
                                            {results.status === "profit" && <TrendingUp size={40} />}
                                            {results.status === "loss" && <TrendingDown size={40} />}
                                            {results.status === "neutral" && <RefreshCcw size={40} className="animate-spin-slow" />}
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-bold uppercase tracking-wider opacity-60">Net Profit / Loss</h4>
                                            <p className={`text-4xl font-black mt-2 ${results.status === "profit" ? "text-green-600" :
                                                results.status === "loss" ? "text-red-600" :
                                                    "text-gray-500"
                                                }`}>
                                                {currency}{formatCurrency(results.netProfit)}
                                            </p>
                                        </div>

                                        <div className={`inline-block px-4 py-1 rounded-full text-xs font-black uppercase ${results.status === "profit" ? "bg-green-500 text-white" :
                                            results.status === "loss" ? "bg-red-500 text-white" :
                                                "bg-gray-500 text-white"
                                            }`}>
                                            {results.profitPercentage > 0 ? "+" : ""}{results.profitPercentage.toFixed(2)}% ROI
                                        </div>

                                        <div className="pt-8 space-y-4 text-left border-t border-gray-100 dark:border-gray-800">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm text-gray-500">Gross Revenue</span>
                                                <span className="text-sm font-bold">{currency}{formatCurrency(results.grossRevenue)}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-red-500">
                                                <span className="text-sm">Total Expenses</span>
                                                <span className="text-sm font-bold">-{currency}{formatCurrency(results.totalCost)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Info & Branding */}
                                <div className="p-6 text-center space-y-6">
                                    <p className="text-xs text-gray-400 font-medium">
                                        "Powered by WebTurex Ecommerce Tools"
                                    </p>

                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className="p-1 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600"
                                    >
                                        <Link
                                            href="https://wa.me/8801618025374"
                                            target="_blank"
                                            className="block w-full bg-white dark:bg-gray-950 px-6 py-6 rounded-[22px] font-bold text-sm transition-all hover:bg-transparent hover:text-white"
                                        >
                                            <span className="flex flex-col items-center gap-2">
                                                <span>একটি প্রফেশনাল ওয়েবসাইট চান?</span>
                                                <span className="flex items-center gap-2 text-blue-600 hover:text-white">WebTurex সাথে যোগাযোগ করুন <ArrowRight size={16} /></span>
                                            </span>
                                        </Link>
                                    </motion.div>
                                </div>

                            </div>
                        </div>

                    </div>

                    {/* Tips Section */}
                    <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "সঠিক ডাটা দিন", desc: "সেরা রেজাল্টের জন্য শিপিং এবং প্রোডাকশন খরচ সঠিকভাবে বসান।" },
                            { title: "অ্যাড কস্ট কন্ট্রোল", desc: "অ্যাড কস্ট পার অর্ডার বৃদ্ধি পেলে লাভের পরিমান অনেক কমে যায়।" },
                            { title: "ব্রেক-ইভেন চেক করুন", desc: "কত টাকায় পন্য বিক্রি করলে আপনার ক্ষতি হবে না তা সহজে দেখুন।" }
                        ].map((tip, i) => (
                            <div key={i} className="glass p-8 rounded-3xl space-y-3">
                                <Info size={24} className="text-blue-600" />
                                <h5 className="font-bold text-lg">{tip.title}</h5>
                                <p className="text-sm text-gray-500">{tip.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            <Footer />
        </main>
    );
}
