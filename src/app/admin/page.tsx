"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Header from "@/components/Header";
import { Table, Trash2, Edit, Plus, Users, Layout, Briefcase, MessageSquare, Lock, Eye } from "lucide-react";
import { AddPortfolioModal } from "@/components/AddPortfolioModal";
import { AddServiceModal } from "@/components/AddServiceModal";

export default function AdminDashboard() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
    const [isServiceOpen, setIsServiceOpen] = useState(false);

    // Simple Admin Security (Client side demo, should ideally use Supabase Auth)
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [password, setPassword] = useState("");

    useEffect(() => {
        if (isAuthorized) {
            fetchRequests();
        }
    }, [isAuthorized]);

    async function fetchRequests() {
        setLoading(true);
        const { data, error } = await supabase
            .from("contact_requests")
            .select("*")
            .order("created_at", { ascending: false });

        if (!error && data) {
            setRequests(data);
        }
        setLoading(false);
    }

    async function deleteRequest(id: string) {
        if (!confirm("Are you sure?")) return;
        const { error } = await supabase.from("contact_requests").delete().eq("id", id);
        if (!error) fetchRequests();
    }

    if (!isAuthorized) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-950 p-6">
                <div className="glass p-12 rounded-[40px] w-full max-w-md text-center">
                    <div className="w-16 h-16 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-bold mb-8">Admin Access</h1>
                    <input
                        type="password"
                        placeholder="Enter Admin Password"
                        className="w-full bg-white/5 p-4 rounded-xl outline-none focus:ring-1 focus:ring-blue-500 mb-6"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && password === "admin123" && setIsAuthorized(true)}
                    />
                    <button
                        onClick={() => password === "admin123" ? setIsAuthorized(true) : alert("Wrong password")}
                        className="w-full bg-blue-600 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all"
                    >
                        Unlock Dashboard
                    </button>
                    <p className="text-xs text-gray-500 mt-6">Contact developer for default password</p>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <Header />
            <div className="pt-32 pb-20 px-6">
                <div className="container mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                        <div>
                            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                            <p className="text-sm text-gray-500">Manage your agency requests and content.</p>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setIsServiceOpen(true)}
                                className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-blue-500/20 hover:scale-105 transition-all"
                            >
                                <Plus size={18} /> Add Service
                            </button>
                            <button
                                onClick={() => setIsPortfolioOpen(true)}
                                className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-indigo-500/20 hover:scale-105 transition-all"
                            >
                                <Plus size={18} /> Add Portfolio
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        {[
                            { label: "Total Requests", value: requests.length, icon: MessageSquare, color: "text-blue-600" },
                            { label: "Pending", value: requests.filter(r => r.status === 'pending').length, icon: Layout, color: "text-orange-600" },
                            { label: "New Clients", value: requests.length > 0 ? 1 : 0, icon: Briefcase, color: "text-green-600" },
                            { label: "Portfolio Items", value: "?", icon: Users, color: "text-purple-600" },
                        ].map((stat) => (
                            <div key={stat.label} className="glass p-6 rounded-2xl hover:border-blue-500/30 transition-all">
                                <stat.icon className={`${stat.color} mb-4`} size={24} />
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">{stat.label}</p>
                                <p className="text-3xl font-bold mt-1">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="glass rounded-[32px] overflow-hidden border border-white/20 shadow-xl">
                        <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white/50 dark:bg-black/20">
                            <h2 className="text-xl font-bold">Recent Inquiries</h2>
                            <button onClick={fetchRequests} className="text-sm text-blue-600 font-bold hover:underline">Refresh List</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-100/50 dark:bg-gray-900/50 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-8 py-5">Client Name</th>
                                        <th className="px-8 py-5">Phone & Email</th>
                                        <th className="px-8 py-5">Service</th>
                                        <th className="px-8 py-5">Budget</th>
                                        <th className="px-8 py-5">Date</th>
                                        <th className="px-8 py-5">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {loading ? (
                                        <tr><td colSpan={6} className="p-12 text-center text-gray-500">Loading requests...</td></tr>
                                    ) : requests.length === 0 ? (
                                        <tr><td colSpan={6} className="p-12 text-center text-gray-500">No requests found.</td></tr>
                                    ) : requests.map((req) => (
                                        <tr key={req.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                                            <td className="px-8 py-6 font-bold">{req.name}</td>
                                            <td className="px-8 py-6">
                                                <div className="text-sm">{req.phone}</div>
                                                <div className="text-xs text-gray-500">{req.email}</div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-2 py-1 rounded">
                                                    {req.service_name}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 font-bold text-green-600">৳{req.budget}</td>
                                            <td className="px-8 py-6 text-xs text-gray-400">{new Date(req.created_at).toLocaleDateString()}</td>
                                            <td className="px-8 py-6">
                                                <div className="flex gap-2">
                                                    <button onClick={() => deleteRequest(req.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition-colors">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <AddPortfolioModal
                isOpen={isPortfolioOpen}
                onClose={() => setIsPortfolioOpen(false)}
                onRefresh={fetchRequests}
            />
            <AddServiceModal
                isOpen={isServiceOpen}
                onClose={() => setIsServiceOpen(false)}
                onRefresh={fetchRequests}
            />
        </main>
    );
}

