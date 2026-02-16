"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppFloating = () => {
    return (
        <motion.a
            href="https://wa.me/8801618025374"
            target="_blank"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-green-600 transition-colors"
            aria-label="Contact on WhatsApp"
        >
            <MessageCircle size={32} />
            <span className="absolute -top-2 -right-2 bg-red-500 w-4 h-4 rounded-full animate-ping" />
            <span className="absolute -top-2 -right-2 bg-red-500 w-4 h-4 rounded-full" />
        </motion.a>
    );
};

export default WhatsAppFloating;
