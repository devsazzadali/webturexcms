"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Layout, Code, Zap, CheckCircle2, ArrowUpRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const iconMap: { [key: string]: any } = {
    "WordPress": ShoppingCart,
    "Shopify": Zap,
    "Custom Code": Code,
    "Landing Page": Layout,
};

const colorMap: { [key: string]: string } = {
    "WordPress": "bg-blue-500",
    "Shopify": "bg-purple-600",
    "Custom Code": "bg-indigo-600",
    "Landing Page": "bg-orange-500",
};

const Services = () => {
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    async function fetchServices() {
        setLoading(true);
        const { data, error } = await supabase
            .from("services")
            .select("*")
            .order("created_at", { ascending: true });

        if (!error && data) {
            setServices(data);
        }
        setLoading(false);
    }

    return (
        <section id="services" className="py-24 px-6 bg-white dark:bg-[#020617]">
            <div className="container mx-auto">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6"
                    >
                        আমাদের <span className="gradient-text">ই-কমার্স সেবাসমূহ</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                    >
                        আপনার বাজেটের মধ্যে সেরা কোয়ালিটির ই-কমার্স সলিউশন দিতে আমরা প্রতিশ্রুতিবদ্ধ।
                    </motion.p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin text-blue-600" size={40} />
                    </div>
                ) : services.length === 0 ? (
                    <div className="text-center py-20 opacity-50">
                        <p>কোনো সার্ভিস পাওয়া যায়নি।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => {
                            const Icon = iconMap[service.category] || ShoppingCart;
                            const colorClass = colorMap[service.category] || "bg-blue-500";

                            return (
                                <motion.div
                                    key={service.id || index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -10 }}
                                    className="glass p-8 rounded-3xl relative flex flex-col h-full border border-gray-100 dark:border-gray-800 premium-shadow group"
                                >
                                    <div className={`${colorClass} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                                        <Icon size={28} />
                                    </div>

                                    <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                                    <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-4">{service.subtitle}</p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Placeholder for features if not in DB, or handle if you add them to DB later */}
                                    <div className="space-y-3 mb-8 flex-grow">
                                        {["প্রোফেশনাল ডিজাইন", "পেমেন্ট গেটওয়ে", "মোবাইল আপটিমাইজ"].map((feature) => (
                                            <div key={feature} className="flex items-center gap-2 text-sm text-gray-500">
                                                <CheckCircle2 size={16} className="text-green-500" />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mt-auto">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-xs text-red-500 font-bold bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">মিনিমাম বাজেট</span>
                                            <span className="text-lg font-bold">৳{service.min_price}</span>
                                        </div>
                                        <Link
                                            href="#contact"
                                            className="w-full flex items-center justify-center gap-2 bg-gray-900 dark:bg-white dark:text-black text-white p-3 rounded-xl text-sm font-bold hover:bg-blue-600 dark:hover:bg-blue-100 transition-colors"
                                        >
                                            Request Service
                                            <ArrowUpRight size={16} />
                                        </Link>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Services;
