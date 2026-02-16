"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, X, Image as ImageIcon, Link as LinkIcon, Save, Loader2 } from "lucide-react";

export const AddPortfolioModal = ({ isOpen, onClose, onRefresh }: { isOpen: boolean, onClose: () => void, onRefresh: () => void }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "WordPress",
        technology: "",
        image: "",
        live_view_link: "",
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const techArray = formData.technology.split(",").map(t => t.trim());
            const { error } = await supabase
                .from("portfolio")
                .insert([{
                    ...formData,
                    technology: techArray
                }]);

            if (error) throw error;
            onRefresh();
            onClose();
        } catch (error) {
            console.error(error);
            alert("Error adding portfolio item");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <div className="glass w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Add New Portfolio</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Project Name</label>
                        <input required className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none focus:ring-1 focus:ring-blue-500" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-wider opacity-60">Category</label>
                            <select className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                <option>WordPress</option>
                                <option>Shopify</option>
                                <option>Custom Code</option>
                                <option>Landing Page</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-wider opacity-60">Tech (comma separated)</label>
                            <input className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.technology} onChange={e => setFormData({ ...formData, technology: e.target.value })} placeholder="Next.js, Tailwind, etc" />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Image URL</label>
                        <input className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Live Link</label>
                        <input className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.live_view_link} onChange={e => setFormData({ ...formData, live_view_link: e.target.value })} />
                    </div>
                    <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 mt-4 transition-all">
                        {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        Save Portfolio
                    </button>
                </form>
            </div>
        </div>
    );
};
