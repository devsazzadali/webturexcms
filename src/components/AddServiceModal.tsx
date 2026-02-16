"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { X, Save, Loader2, Tag, DollarSign as DollarIcon } from "lucide-react";

export const AddServiceModal = ({ isOpen, onClose, onRefresh }: { isOpen: boolean, onClose: () => void, onRefresh: () => void }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        subtitle: "",
        description: "",
        min_price: "",
        max_price: "",
        category: "WordPress",
    });

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await supabase
                .from("services")
                .insert([{
                    ...formData,
                    min_price: parseFloat(formData.min_price),
                    max_price: formData.max_price ? parseFloat(formData.max_price) : null
                }]);

            if (error) throw error;
            onRefresh();
            onClose();
        } catch (error) {
            console.error(error);
            alert("Error adding service");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <div className="glass w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Add New Service</h2>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full"><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Service Name</label>
                        <input required className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Subtitle</label>
                        <input className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.subtitle} onChange={e => setFormData({ ...formData, subtitle: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-wider opacity-60">Min Price</label>
                            <input type="number" className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.min_price} onChange={e => setFormData({ ...formData, min_price: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase tracking-wider opacity-60">Category</label>
                            <select className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                <option>WordPress</option>
                                <option>Shopify</option>
                                <option>Custom Code</option>
                                <option>Landing Page</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-60">Description</label>
                        <textarea rows={3} className="w-full bg-white/5 dark:bg-black/20 p-3 rounded-xl outline-none resize-none" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 mt-4 transition-all">
                        {loading ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        Save Service
                    </button>
                </form>
            </div>
        </div>
    );
};
