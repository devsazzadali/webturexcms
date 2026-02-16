"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Layout,
    Globe,
    Package,
    Truck,
    Wallet,
    TrendingUp,
    CheckCircle2,
    AlertCircle,
    XCircle,
    ArrowRight,
    ArrowLeft,
    RefreshCcw,
    Zap,
    HelpCircle,
    ShoppingBag,
    Star
} from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 'result';

interface Option {
    label: string;
    subLabel?: string;
    value: string;
    icon: any;
}

export default function PlatformSelector() {
    const [step, setStep] = useState<Step>(1);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [result, setResult] = useState<any>(null);

    const questions: Record<number, { question: string; icon: any; options: Option[] }> = {
        1: {
            question: "আপনি কি ধরনের পণ্য বিক্রি করবেন?",
            icon: ShoppingBag,
            options: [
                { label: "Physical Product", subLabel: "চাল, ডাল, ইলেকট্রনিক্স বা জামাকাপড়", value: "physical", icon: Package },
                { label: "Digital Product", subLabel: "সফটওয়্যার, কোর্স বা ই-বুক", value: "digital", icon: Globe }
            ]
        },
        2: {
            question: "আপনার মূল মার্কেট কোথায়?",
            icon: Globe,
            options: [
                { label: "Local (Bangladesh)", subLabel: "বিকাশ, নগদ বা রকেট পেমেন্ট লাগবে", value: "local", icon: Truck },
                { label: "International", subLabel: "Stripe, PayPal বা কার্ড পেমেন্ট লাগবে", value: "international", icon: Globe }
            ]
        },
        3: {
            question: "পন্যের সংখ্যা (Quantity) কেমন হতে পারে?",
            icon: Package,
            options: [
                { label: "অল্প (Low)", subLabel: "১ থেকে ২০টি পন্য", value: "low", icon: Package },
                { label: "মাঝারি (Medium)", subLabel: "২০ থেকে ১০০টি পন্য", value: "medium", icon: Package },
                { label: "অনেক (High)", subLabel: "১০০ এর বেশি পন্য", value: "high", icon: Package }
            ]
        },
        4: {
            question: "ব্যবসার ধরন কেমন?",
            icon: HelpCircle,
            options: [
                { label: "Own Stock", subLabel: "নিজের গোডাউনে পন্য রেখে বিক্রি", value: "own", icon: CheckCircle2 },
                { label: "Dropshipping", subLabel: "অন্যের পন্য সাপ্লায়ার থেকে সরাসরি ডেলিভারি", value: "dropshipping", icon: Zap }
            ]
        },
        5: {
            question: "আপনার বাজেট কত?",
            icon: Wallet,
            options: [
                { label: "অল্প বাজেট (Low)", subLabel: "১০ হাজার থেকে ২০ হাজার টাকা", value: "low_budget", icon: Wallet },
                { label: "মাঝারি (Medium)", subLabel: "২০ হাজার থেকে ৫০ হাজার টাকা", value: "mid_budget", icon: Wallet },
                { label: "বেশি বাজেট (Premium)", subLabel: "৫০ হাজার টাকার উপরে", value: "high_budget", icon: Wallet }
            ]
        },
        6: {
            question: "ভবিষৎে ব্যবসার বড় কোনো পরিকল্পনা (Scaling Plan) আছে?",
            icon: TrendingUp,
            options: [
                { label: "হ্যাঁ (Yes)", subLabel: "ব্যবসা অনেক বড় করার চিন্তা আছে", value: "scaling_yes", icon: TrendingUp },
                { label: "না (No)", subLabel: "এখন যতটুকু আছে তাতেই সন্তুষ্ট", value: "scaling_no", icon: HelpCircle }
            ]
        }
    };

    const handleAnswer = (value: string) => {
        if (typeof step !== 'number') return;

        const nextAnswers = { ...answers, [step]: value };
        setAnswers(nextAnswers);

        if (step < 6) {
            setStep((step + 1) as Step);
        } else {
            calculateResult(nextAnswers);
            setStep('result');
        }
    };

    const goBack = () => {
        if (typeof step === 'number' && step > 1) {
            setStep((step - 1) as Step);
        } else if (step === 'result') {
            setStep(6);
        }
    };

    const calculateResult = (finalAnswers: Record<number, string>) => {
        let wpScore = 0;
        let shopifyScore = 0;
        let customScore = 0;

        // Logic Implementation
        if (finalAnswers[2] === "local") wpScore += 10;
        if (finalAnswers[2] === "international") shopifyScore += 10;

        if (finalAnswers[4] === "dropshipping") shopifyScore += 15;
        if (finalAnswers[5] === "low_budget") wpScore += 15;
        if (finalAnswers[5] === "high_budget") {
            shopifyScore += 5;
            customScore += 15;
        }

        if (finalAnswers[3] === "high" && finalAnswers[6] === "scaling_yes") {
            customScore += 10;
            shopifyScore += 5;
        }

        if (finalAnswers[1] === "digital") wpScore += 5;

        // Determine Recommendation
        let recommended, alternative, avoid;

        if (wpScore >= shopifyScore && wpScore >= customScore) {
            recommended = "WordPress (WooCommerce)";
            alternative = "Shopify";
            avoid = "Custom Ecommerce (Initial Stage)";
        } else if (shopifyScore >= wpScore && shopifyScore >= customScore) {
            recommended = "Shopify";
            alternative = "WordPress";
            avoid = "Normal PHP Script";
        } else {
            recommended = "Custom Ecommerce";
            alternative = "Shopify";
            avoid = "Basic WordPress";
        }

        const platformDetails: any = {
            "WordPress (WooCommerce)": {
                desc: "কম বাজেটে নিজস্ব ই-কমার্স শুরুর সেরা মাধ্যম। এর সবচেয়ে বড় সুবিধা হলো বাংলাদেশে এটি সবচেয়ে জনপ্রিয় এবং পেমেন্ট গেটওয়ে সাপোর্ট ভালো পাওয়া যায়।",
                pros: ["বাজেট ফ্রেন্ডলি", "ফুল কন্ট্রোল (নিজের সার্ভারে)", "বিকাশ/নগদ পেমেন্ট গেটওয়ে সহজে পাওয়া যায়", "SEO এর জন্য সেরা"],
                cons: ["মেইনটেনেন্স নিজেকে করতে হয়", "সিকিউরিটি নিয়ে একটু সচেতন থাকতে হয়", "বেশি পন্য বা বেশি ট্রাফিক হলে স্লো হতে পারে"],
                cost: "১০,০০০ - ২০,০০০ টাকা (শুরুতে)",
                icon: Layout
            },
            "Shopify": {
                desc: "ইন্টারন্যাশনাল বা ড্রপশিপিং ব্যবসার জন্য শপিফাই হলো পৃথিবীর সেরা প্ল্যাটফর্ম। এর মেইনটেনেন্স বা হোস্টিং নিয়ে কোনো চিন্তা করতে হয় না।",
                pros: ["খুবই দ্রুত সেটআপ", "ড্রপশিপিং এর জন্য সেরা টুলস", "সারা বিশ্ব থেকে পেমেন্ট নেয়া সহজ", "হোস্টিং নিয়ে কোনো ভয় নেই"],
                cons: ["মাসিক সাবস্ক্রিপশন ফি (২৯ ডলার+)", "প্রতিটি বিক্রয়ে ট্রানজিশন ফি কাটে", "বাংলাদেশি পেমেন্ট গেটওয়ে সেটাপ করা একটু জটিল হতে পারে"],
                cost: "মাঝারি থেকে বেশি (মাসিক ফি সাথে আছে)",
                icon: ShoppingBag
            },
            "Custom Ecommerce": {
                desc: "যদি আপনার বাজেট এবং ব্যবসার ভলিউম অনেক বড় হয়, তবে কাস্টম ইকমার্স আপনার জন্য সেরা। এটি আপনার নির্দিষ্ট প্রয়োজন অনুযায়ী তৈরি করা হয়।",
                pros: ["অসাধারণ পারফরম্যান্স এবং স্পিড", "সর্বোচ্চ সিকিউরিটি", "যত খুশি ডাটা হ্যান্ডেল করতে পারে", "আপনার ইচ্ছামত ফিচার বানানো যায়"],
                cons: ["ডেভেলপমেন্ট কস্ট অনেক বেশি", "বড় টিম বা দক্ষ ডেভেলপার দরকার", "তৈরি হতে সময় বেশি লাগে"],
                cost: "৮০,০০০ - ৫,০০,০০০+ টাকা",
                icon: Zap
            }
        };

        setResult({
            recommended: platformDetails[recommended],
            recommendedName: recommended,
            alternative: platformDetails[alternative],
            alternativeName: alternative,
            avoid: avoid
        });
    };

    const reset = () => {
        setStep(1);
        setAnswers({});
        setResult(null);
    };

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-[#020617] text-gray-900 dark:text-gray-100 font-hind">
            <Header />

            <div className="pt-32 pb-20 px-6">
                <div className="container mx-auto max-w-4xl">
                    {/* Header */}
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
                            Ecommerce <span className="gradient-text">Platform Selector</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                        >
                            আপনার ব্যবসার জন্য কোন ইকমার্স প্ল্যাটফর্মটি সবচেয়ে ভালো হবে? আমাদের স্মার্ট টুলের সাহায্যে এখনই জেনে নিন।
                        </motion.p>
                    </div>

                    {/* Progress Bar */}
                    {step !== 'result' && (
                        <div className="mb-10 max-w-md mx-auto">
                            <div className="flex justify-between text-xs font-bold mb-2 opacity-60">
                                <span>ধাপ {step} / 6</span>
                                <span>{Math.round((step as number / 6) * 100)}% সম্পন্ন</span>
                            </div>
                            <div className="h-2 w-full bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(step as number / 6) * 100}%` }}
                                    className="h-full bg-blue-600"
                                />
                            </div>
                        </div>
                    )}

                    {/* Content Area */}
                    <div className="relative min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {step !== 'result' ? (
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="glass p-8 md:p-12 rounded-[40px] shadow-xl border border-white/20"
                                >
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                                            {(() => {
                                                const Icon = (questions as any)[step].icon;
                                                return <Icon size={24} />;
                                            })()}
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-bold">{(questions as any)[step].question}</h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {(questions as any)[step].options.map((option: Option, idx: number) => (
                                            <button
                                                key={idx}
                                                onClick={() => handleAnswer(option.value)}
                                                className="group text-left p-6 rounded-3xl border-2 border-transparent bg-gray-50 dark:bg-gray-900/50 hover:border-blue-600 hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 shadow-sm hover:shadow-xl"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                                        <option.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-lg mb-1">{option.label}</div>
                                                        <div className="text-sm opacity-60 leading-relaxed">{option.subLabel}</div>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    {step > 1 && (
                                        <button
                                            onClick={goBack}
                                            className="mt-8 flex items-center gap-2 text-sm font-bold opacity-60 hover:opacity-100 transition-opacity"
                                        >
                                            <ArrowLeft size={16} /> আগের ধাপে যান
                                        </button>
                                    )}
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="space-y-8"
                                >
                                    {/* Recommended Result */}
                                    <div className="glass p-8 md:p-12 rounded-[40px] border-2 border-green-500/30 shadow-2xl shadow-green-500/10 relative overflow-hidden">
                                        {(() => {
                                            const RecIcon = result.recommended.icon;
                                            return (
                                                <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                                                    <RecIcon size={200} />
                                                </div>
                                            );
                                        })()}

                                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-black uppercase tracking-wider mb-6">
                                            <Star size={14} fill="currentColor" /> Recommended for You
                                        </div>

                                        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                                            <div className="w-20 h-20 bg-green-600 text-white rounded-3xl flex items-center justify-center shadow-lg shadow-green-600/20">
                                                {(() => {
                                                    const RecIcon = result.recommended.icon;
                                                    return <RecIcon size={40} />;
                                                })()}
                                            </div>
                                            <h2 className="text-3xl md:text-5xl font-black">{result.recommendedName}</h2>
                                        </div>

                                        <p className="text-lg md:text-xl font-medium opacity-80 leading-relaxed mb-10 max-w-3xl">
                                            {result.recommended.desc}
                                        </p>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                                            <div className="space-y-4">
                                                <h4 className="font-bold flex items-center gap-2 text-green-600">
                                                    <CheckCircle2 size={18} /> সুবিধা (Pros)
                                                </h4>
                                                <ul className="space-y-3">
                                                    {result.recommended.pros.map((pro: string, i: number) => (
                                                        <li key={i} className="flex items-start gap-3 text-sm font-semibold opacity-70">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5"></div>
                                                            {pro}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="space-y-4">
                                                <h4 className="font-bold flex items-center gap-2 text-red-500">
                                                    <XCircle size={18} /> অসুবিধে (Cons)
                                                </h4>
                                                <ul className="space-y-3">
                                                    {result.recommended.cons.map((con: string, i: number) => (
                                                        <li key={i} className="flex items-start gap-3 text-sm font-semibold opacity-70">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5"></div>
                                                            {con}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 dark:bg-gray-900/60 p-6 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                <div>
                                                    <div className="text-xs font-bold opacity-50 uppercase tracking-widest mb-1">Estimated Cost</div>
                                                    <div className="text-2xl font-black text-blue-600">{result.recommended.cost}</div>
                                                </div>
                                                <button
                                                    onClick={reset}
                                                    className="flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all active:scale-95"
                                                >
                                                    <RefreshCcw size={16} /> পুনরায় দেখুন
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Alternative & Avoid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="glass p-8 rounded-[40px] border border-blue-500/20">
                                            <div className="text-xs font-black text-blue-600 uppercase mb-4 tracking-tighter flex items-center gap-2">
                                                <AlertCircle size={14} /> Alternative Platform
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3">{result.alternativeName}</h3>
                                            <p className="text-sm opacity-60 leading-relaxed mb-4">
                                                বাজেট বা টেকনিক্যাল নলেজ বেশি থাকলে আপনি এটিও দেখতে পারেন।
                                            </p>
                                        </div>
                                        <div className="glass p-8 rounded-[40px] border border-red-500/10 opacity-70">
                                            <div className="text-xs font-black text-red-500/60 uppercase mb-4 tracking-tighter flex items-center gap-2">
                                                <XCircle size={14} /> Platforms to Avoid
                                            </div>
                                            <h3 className="text-2xl font-bold mb-3">{result.avoid}</h3>
                                            <p className="text-sm opacity-60 leading-relaxed mb-4">
                                                এই পর্যায়ে এগুলো বাদ দেয়াই ভালো।
                                            </p>
                                        </div>
                                    </div>

                                    {/* CTA Section */}
                                    <div className="text-center space-y-8 py-10">
                                        <p className="text-sm text-gray-400 font-medium tracking-wide">
                                            "Powered by WebTurex Ecommerce Tools"
                                        </p>

                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className="max-w-2xl mx-auto p-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-2xl shadow-blue-500/20"
                                        >
                                            <Link
                                                href="https://wa.me/8801618025374"
                                                target="_blank"
                                                className="block w-full bg-white dark:bg-[#020617] p-8 md:p-10 rounded-[22px] font-bold transition-all group"
                                            >
                                                <div className="flex flex-col items-center gap-4 text-center">
                                                    <div className="text-xl md:text-2xl font-black">একটি প্রফেশনাল ই-কমার্স ওয়েবসাইট বিল্ড করতে চান?</div>
                                                    <p className="text-sm opacity-60 max-w-lg mb-4">WebTurex আপনাকে একটি প্রফিটেবল ই-কমার্স বিজনেস সেটআপে সাহায্য করবে। আমাদের সাথে ফ্রি কনসালটেশন করতে নিচের বাটনে ক্লিক করুন।</p>
                                                    <span className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-full text-lg shadow-xl shadow-blue-600/30 group-hover:scale-105 transition-transform">
                                                        Build My Ecommerce Website with WebTurex <ArrowRight size={20} />
                                                    </span>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* FAQ / Help Section */}
                    {step !== 'result' && (
                        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { title: "সঠিক সিদ্ধান্ত নিন", desc: "ভুল প্ল্যাটফর্ম সিলেক্ট করলে ভবিষৎে ব্যবসার ক্ষতি হতে পারে।" },
                                { title: "বাজেট প্লানিং", desc: "লং টার্ম ব্যবসার জন্য সাবস্ক্রিপশন ফি গুলো আগে থেকেই মাথায় রাখুন।" },
                                { title: "প্রযুক্তিগত সহায়তা", desc: "কোনো প্রশ্ন থাকলে সরাসরি আমাদের টিমের সাথে কথা বলুন।" }
                            ].map((tip, i) => (
                                <div key={i} className="glass p-8 rounded-3xl space-y-3">
                                    <InfoLabel icon={HelpCircle} />
                                    <h5 className="font-bold text-lg">{tip.title}</h5>
                                    <p className="text-sm text-gray-400 leading-relaxed">{tip.desc}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    );
}

function InfoLabel({ icon: Icon }: { icon: any }) {
    return (
        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
            <Icon size={20} />
        </div>
    );
}
