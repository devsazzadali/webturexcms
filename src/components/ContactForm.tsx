"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, User, Briefcase, DollarSign, MessageSquare, CheckCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

const ContactForm = () => {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        service: "WordPress Ecommerce",
        budget: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from("contact_requests")
                .insert([
                    {
                        name: formData.name,
                        phone: formData.phone,
                        email: formData.email,
                        service_name: formData.service,
                        budget: parseFloat(formData.budget),
                        message: formData.message,
                    },
                ]);

            if (error) throw error;
            setSubmitted(true);
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("দুঃখিত, কোনো একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (submitted) {
        return (
            <div className="py-24 px-6 text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-xl mx-auto glass p-12 rounded-3xl"
                >
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">ধন্যবাদ সহকারে গ্রহণ করা হলো!</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        আপনার রিকোয়েস্ট আমরা পেয়েছি। খুব শীঘ্রই আমাদের একজন প্রতিনিধি আপনার সাথে যোগাযোগ করবেন।
                    </p>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="text-blue-600 font-bold hover:underline"
                    >
                        আরেকটি রিকোয়েস্ট পাঠান
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <section id="contact" className="py-24 px-6">
            <div className="container mx-auto">
                <div className="max-w-6xl mx-auto glass rounded-[40px] overflow-hidden shadow-2xl border border-white/20">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Info Side */}
                        <div className="bg-blue-600 p-12 text-white">
                            <h2 className="text-4xl font-bold mb-8">আপনার প্রজেক্ট <br />নিয়ে আলোচনা করি</h2>
                            <p className="text-blue-100 mb-12 text-lg">
                                আপনার ই-কমার্স বিজনেসকে বড় করতে আমরা সঠিক পরামর্শ ও কারিগরি সহায়তা দিতে প্রস্তুত। আজই যোগাযোগ করুন।
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-blue-200">সরাসরি কল করুন</p>
                                        <p className="text-xl font-bold">01618-025374</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-blue-200">ইমেইল করুন</p>
                                        <p className="text-xl font-bold">hello@webturex.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-20">
                                <p className="text-sm text-blue-200 mb-4">সোশ্যাল মিডিয়া</p>
                                <div className="flex gap-4">
                                    {/* Icons could go here */}
                                    <span className="text-sm font-semibold">FB / YT / LI</span>
                                </div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div className="p-12 bg-white dark:bg-gray-950">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold flex items-center gap-2">
                                            <User size={16} /> নাম
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="আপনার নাম"
                                            className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold flex items-center gap-2">
                                            <Phone size={16} /> ফোন নম্বর
                                        </label>
                                        <input
                                            required
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="017XXXXXXXX"
                                            className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Mail size={16} /> ইমেইল ঠিকানা
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="example@mail.com"
                                        className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <Briefcase size={16} /> সার্ভিস সিলেক্ট করুন
                                    </label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                    >
                                        <option>WordPress Ecommerce</option>
                                        <option>Shopify Ecommerce</option>
                                        <option>Custom Code Ecommerce</option>
                                        <option>Landing Page</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <DollarSign size={16} /> আপনার সম্ভাব্য বাজেট (৳)
                                    </label>
                                    <input
                                        required
                                        type="number"
                                        name="budget"
                                        value={formData.budget}
                                        onChange={handleChange}
                                        placeholder="আপনার বাজেট উল্লেখ করুন (নমনীয়)"
                                        className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                                    />
                                    <p className="text-[10px] text-gray-500 font-medium">* আমরা আপনার বাজেট অনুযায়ী সেরা সলিউশন দেওয়ার চেষ্টা করবো।</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2">
                                        <MessageSquare size={16} /> বিস্তারিত বার্তা
                                    </label>
                                    <textarea
                                        rows={4}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="আপনার প্রজেক্ট সম্পর্কে কিছু বলুন..."
                                        className="w-full bg-gray-50 dark:bg-gray-900 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-16 relative overflow-hidden group bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 animate-gradient" />
                                    <span className="relative z-10 flex items-center justify-center gap-3">
                                        {loading ? "লোডিং হচ্ছে..." : "রিকোয়েস্ট পাঠান"}
                                        <Send size={20} />
                                    </span>
                                </button>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
