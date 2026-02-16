"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const Portfolio = () => {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPortfolio();
    }, []);

    async function fetchPortfolio() {
        setLoading(true);
        const { data, error } = await supabase
            .from("portfolio")
            .select("*")
            .order("created_at", { ascending: false });

        if (!error && data) {
            setProjects(data);
        }
        setLoading(false);
    }

    return (
        <section id="portfolio" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold mb-6"
                        >
                            আমাদের <span className="gradient-text">সফল কাজসমূহ</span>
                        </motion.h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            আমরা গর্বের সাথে উল্লেখ করি আমাদের আগের কিছু প্রজেক্ট যা ক্লায়েন্টদের ব্যবসার উন্নতিতে সাহায্য করেছে।
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin text-blue-600" size={40} />
                    </div>
                ) : projects.length === 0 ? (
                    <div className="text-center py-20 opacity-50">
                        <p>কোনো প্রজেক্ট পাওয়া যায়নি।</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id || index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 premium-shadow"
                            >
                                <div className="aspect-video bg-gray-200 dark:bg-gray-700 relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                        <img
                                            src={project.image || `https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200`}
                                            alt={project.name}
                                            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                        <div className="flex gap-4">
                                            {project.live_view_link && (
                                                <Link href={project.live_view_link} target="_blank" className="bg-white text-black p-3 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
                                                    <ExternalLink size={20} />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{project.category}</span>
                                            <h3 className="text-2xl font-bold mt-1">{project.name}</h3>
                                        </div>
                                        <div className="flex gap-2 flex-wrap justify-end max-w-[200px]">
                                            {project.technology?.map((t: string) => (
                                                <span key={t} className="text-[10px] bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md font-medium">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    {project.live_view_link && (
                                        <Link href={project.live_view_link} className="inline-flex items-center gap-2 text-sm font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-600 transition-colors mt-4">
                                            লাইভ প্রিভিউ দেখুন
                                        </Link>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Portfolio;
