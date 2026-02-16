"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Calculator, Package, Truck, Target } from "lucide-react";

export default function CostCalculate() {
    const [inputs, setInputs] = useState({
        product: "",
        delivery: "",
        marketing: "",
    });

    const total = (parseFloat(inputs.product) || 0) + (parseFloat(inputs.delivery) || 0) + (parseFloat(inputs.marketing) || 0);

    return (
        <main className="min-h-screen">
            <Header />
            <div className="pt-40 pb-20 px-6">
                <div className="container mx-auto max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass p-12 rounded-[40px]"
                    >
                        <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <Calculator size={32} />
                        </div>
                        <h1 className="text-3xl font-bold mb-4 text-center">বিজনেস কস্ট ক্যালকুলেটর</h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-12 text-center">
                            আপনার প্রতিটি অর্ডারের খরচ হিসাব করুন সহজেই।
                        </p>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold flex items-center gap-2"><Package size={16} /> প্রডাক্টের ক্রয়মূল্য (৳)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                    onChange={(e) => setInputs({ ...inputs, product: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold flex items-center gap-2"><Truck size={16} /> ডেলিভারি চার্জ (৳)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                    onChange={(e) => setInputs({ ...inputs, delivery: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold flex items-center gap-2"><Target size={16} /> মার্কেটিং খরচ (প্রতি অর্ডার) (৳)</label>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                    onChange={(e) => setInputs({ ...inputs, marketing: e.target.value })}
                                />
                            </div>

                            <div className="p-8 bg-orange-500 rounded-3xl text-white text-center mt-8">
                                <p className="text-sm opacity-80 mb-2">মোট খরচ (প্রতি অর্ডারে)</p>
                                <p className="text-4xl font-black">৳ {total}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
