"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { name: "হোম", href: "/" },
        { name: "সার্ভিস", href: "#services" },
        { name: "পোর্টফোলিও", href: "#portfolio" },
        {
            name: "টুলস",
            href: "#",
            dropdown: [
                { name: "Ecommerce Profit Calculator", href: "/profitcalculator" },
                { name: "Invoice Generator", href: "/invoice-generator" },
                { name: "Ecommerce Platform Selector", href: "/platform-selector" },
                { name: "প্রাইস কনভার্টার", href: "/priceconvert" },
                { name: "কস্ট ক্যালকুলেটর", href: "/costcalculate" }
            ]
        },
        { name: "যোগাযোগ", href: "#contact" },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "glass py-2 shadow-sm" : "bg-transparent py-4"}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold gradient-text tracking-tighter">
                    WebTurex
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {menuItems.map((item) => (
                        <div key={item.name} className="relative group">
                            <Link
                                href={item.href}
                                className="text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1"
                            >
                                {item.name}
                                {item.dropdown && <ChevronDown size={14} />}
                            </Link>

                            {item.dropdown && (
                                <div className="absolute top-full left-0 pt-2 hidden group-hover:block w-48">
                                    <div className="glass rounded-xl p-2 shadow-xl border border-white/20">
                                        {item.dropdown.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="block px-4 py-2 text-sm hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    <ThemeToggle />

                    <Link
                        href="https://wa.me/8801618025374"
                        target="_blank"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 flex items-center gap-2"
                    >
                        <MessageCircle size={18} />
                        Contact Now
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <ThemeToggle />
                    <button className="p-2" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/10"
                    >
                        <div className="container mx-auto px-6 py-6 flex flex-col space-y-4">
                            {menuItems.map((item) => (
                                <div key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={() => !item.dropdown && setIsOpen(false)}
                                        className="text-lg font-medium block"
                                    >
                                        {item.name}
                                    </Link>
                                    {item.dropdown && (
                                        <div className="pl-4 mt-2 space-y-2 border-l border-blue-200 dark:border-blue-800">
                                            {item.dropdown.map((sub) => (
                                                <Link
                                                    key={sub.name}
                                                    href={sub.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="block text-sm opacity-80"
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <Link
                                href="https://wa.me/8801618025374"
                                target="_blank"
                                className="bg-blue-600 text-white px-6 py-3 rounded-xl text-center font-semibold flex items-center justify-center gap-2"
                            >
                                <MessageCircle size={18} />
                                WhatsApp Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Header;
