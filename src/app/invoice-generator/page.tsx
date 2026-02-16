"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus, Trash2, Download, Printer, RotateCcw,
    Settings, User, Landmark, Package, Palette,
    CheckCircle, MessageCircle, FileText, Image as ImageIcon,
    Layout
} from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";

// Types
interface InvoiceItem {
    id: string;
    name: string;
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

interface InvoiceData {
    logo: string;
    businessName: string;
    businessAddress: string;
    businessPhone: string;
    businessEmail: string;
    businessWebsite: string;

    invoiceNumber: string;
    invoiceDate: string;
    dueDate: string;
    currency: string;
    paymentMethod: string;

    clientName: string;
    clientAddress: string;
    clientPhone: string;

    items: InvoiceItem[];

    subtotal: number;
    discount: number;
    discountType: "percentage" | "fixed";
    tax: number;
    shipping: number;
    grandTotal: number;

    headerText: string;
    footerText: string;
    notes: string;
    signature: string;

    theme: "light" | "dark" | "minimal";
    accentColor: string;
}

const DEFAULT_INVOICE: InvoiceData = {
    logo: "",
    businessName: "WebTurex",
    businessAddress: "Dhaka, Bangladesh",
    businessPhone: "+880 1618-025374",
    businessEmail: "info@webturex.com",
    businessWebsite: "www.webturex.com",

    invoiceNumber: "INV-" + Math.floor(1000 + Math.random() * 9000),
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: "",
    currency: "৳",
    paymentMethod: "Bkash",

    clientName: "",
    clientAddress: "",
    clientPhone: "",

    items: [
        { id: "1", name: "Modern E-commerce Website", description: "Full stack development with Next.js", quantity: 1, unitPrice: 25000, total: 25000 }
    ],

    subtotal: 25000,
    discount: 0,
    discountType: "percentage",
    tax: 0,
    shipping: 0,
    grandTotal: 25000,

    headerText: "INVOICE",
    footerText: "Thank you for your business!",
    notes: "Please pay within the due date to avoid late fees.",
    signature: "Authorized Signature",

    theme: "light",
    accentColor: "#2563eb",
};

export default function InvoiceGenerator() {
    const [invoice, setInvoice] = useState<InvoiceData>(DEFAULT_INVOICE);
    const [isExporting, setIsExporting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const previewRef = useRef<HTMLDivElement>(null);

    // Load from LocalStorage
    useEffect(() => {
        const saved = localStorage.getItem("webturex_invoice_draft");
        if (saved) {
            try {
                setInvoice(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse saved invoice", e);
            }
        }
    }, []);

    // Save to LocalStorage
    useEffect(() => {
        localStorage.setItem("webturex_invoice_draft", JSON.stringify(invoice));
    }, [invoice]);

    // Recalculate totals
    useEffect(() => {
        const subtotal = invoice.items.reduce((acc, item) => acc + item.total, 0);
        let discountAmount = invoice.discountType === "percentage"
            ? (subtotal * invoice.discount) / 100
            : invoice.discount;

        const taxAmount = (subtotal * invoice.tax) / 100;
        const grandTotal = subtotal - discountAmount + taxAmount + invoice.shipping;

        setInvoice(prev => ({
            ...prev,
            subtotal,
            grandTotal: Math.max(0, grandTotal)
        }));
    }, [invoice.items, invoice.discount, invoice.discountType, invoice.tax, invoice.shipping]);

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setInvoice({ ...invoice, logo: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const addItem = () => {
        const newItem: InvoiceItem = {
            id: Date.now().toString(),
            name: "",
            description: "",
            quantity: 1,
            unitPrice: 0,
            total: 0
        };
        setInvoice({ ...invoice, items: [...invoice.items, newItem] });
    };

    const removeItem = (id: string) => {
        setInvoice({ ...invoice, items: invoice.items.filter(item => item.id !== id) });
    };

    const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
        const newItems = invoice.items.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                if (field === "quantity" || field === "unitPrice") {
                    updated.total = updated.quantity * updated.unitPrice;
                }
                return updated;
            }
            return item;
        });
        setInvoice({ ...invoice, items: newItems });
    };

    const downloadPDF = async () => {
        if (!previewRef.current) return;
        setIsExporting(true);

        try {
            const element = previewRef.current;
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: invoice.theme === 'dark' ? '#0f172a' : '#ffffff'
            });
            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4"
            });

            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
            pdf.save(`${invoice.businessName}_Invoice_${invoice.invoiceNumber}.pdf`);

            setShowSuccessModal(true);
        } catch (error) {
            console.error("PDF Export failed", error);
        } finally {
            setIsExporting(false);
        }
    };

    const printInvoice = () => {
        window.print();
    };

    const resetInvoice = () => {
        if (confirm("Are you sure you want to reset all fields?")) {
            setInvoice(DEFAULT_INVOICE);
            localStorage.removeItem("webturex_invoice_draft");
        }
    };

    return (
        <main className="min-h-screen">
            <Header />
            <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-slate-950 transition-colors duration-500 relative">
                <div className="container mx-auto px-4 md:px-6 no-print">
                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                                WebTurex Premium Invoice Generator (100% Free)
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">
                                Create professional, watermark-free invoices in seconds. Completely free.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={resetInvoice}
                                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/30 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                            >
                                <RotateCcw size={18} /> Reset
                            </button>
                            <button
                                onClick={printInvoice}
                                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                            >
                                <Printer size={18} /> Print
                            </button>
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="space-y-6 custom-scrollbar">
                            {/* Business Info */}
                            <div className="glass p-6 md:p-8 rounded-2xl shadow-xl space-y-4">
                                <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                    <Landmark size={20} /> Business Settings
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                    <div className="md:col-span-2">
                                        <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Logo</label>
                                        <div className="flex items-center gap-4">
                                            {invoice.logo && <img src={invoice.logo} alt="logo" className="w-20 h-20 object-contain border rounded-xl p-2 bg-white" />}
                                            <label className="cursor-pointer flex flex-col items-center justify-center gap-2 w-32 h-20 bg-blue-50/50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 rounded-xl border border-dashed border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group">
                                                <ImageIcon size={20} className="group-hover:scale-110 transition-transform" />
                                                <span className="text-[10px] uppercase font-bold">Logo</span>
                                                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                                            </label>
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Business Name</label>
                                        <input
                                            type="text"
                                            value={invoice.businessName}
                                            onChange={(e) => setInvoice({ ...invoice, businessName: e.target.value })}
                                            className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Email</label>
                                            <input
                                                type="email"
                                                value={invoice.businessEmail}
                                                onChange={(e) => setInvoice({ ...invoice, businessEmail: e.target.value })}
                                                className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Phone</label>
                                            <input
                                                type="text"
                                                value={invoice.businessPhone}
                                                onChange={(e) => setInvoice({ ...invoice, businessPhone: e.target.value })}
                                                className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Business Address</label>
                                        <textarea
                                            value={invoice.businessAddress}
                                            onChange={(e) => setInvoice({ ...invoice, businessAddress: e.target.value })}
                                            className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 h-28 resize-none focus:ring-2 ring-blue-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Client & Invoice Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Client Info */}
                                <div className="glass p-6 rounded-2xl shadow-lg space-y-4">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                        <User size={20} /> Client Information
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Client Name</label>
                                            <input
                                                type="text"
                                                placeholder="Client Name"
                                                value={invoice.clientName}
                                                onChange={(e) => setInvoice({ ...invoice, clientName: e.target.value })}
                                                className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Client Address</label>
                                            <textarea
                                                placeholder="Client Address"
                                                value={invoice.clientAddress}
                                                onChange={(e) => setInvoice({ ...invoice, clientAddress: e.target.value })}
                                                className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 h-24 resize-none focus:ring-2 ring-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="glass p-6 rounded-2xl shadow-lg space-y-4">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                        <FileText size={20} /> Invoice Details
                                    </div>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Invoice #</label>
                                                <input
                                                    type="text"
                                                    value={invoice.invoiceNumber}
                                                    onChange={(e) => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Currency</label>
                                                <select
                                                    value={invoice.currency}
                                                    onChange={(e) => setInvoice({ ...invoice, currency: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none appearance-none"
                                                >
                                                    <option value="৳">BDT (৳)</option>
                                                    <option value="$">USD ($)</option>
                                                    <option value="€">EUR (€)</option>
                                                    <option value="₹">INR (₹)</option>
                                                    <option value="£">GBP (£)</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Date</label>
                                                <input
                                                    type="date"
                                                    value={invoice.invoiceDate}
                                                    onChange={(e) => setInvoice({ ...invoice, invoiceDate: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Due Date</label>
                                                <input
                                                    type="date"
                                                    value={invoice.dueDate}
                                                    onChange={(e) => setInvoice({ ...invoice, dueDate: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Items Section */}
                            <div className="glass p-6 md:p-8 rounded-2xl shadow-lg space-y-4">
                                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-2 mb-6">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold">
                                        <Package size={22} /> Items / Services
                                    </div>
                                    <button
                                        onClick={addItem}
                                        className="text-sm bg-blue-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-500/20"
                                    >
                                        <Plus size={18} /> Add New Item
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {invoice.items.map((item, index) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            key={item.id}
                                            className="p-6 border border-gray-100 dark:border-slate-800/50 rounded-2xl bg-gray-50/50 dark:bg-slate-900/40 relative group"
                                        >
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="absolute -top-3 -right-3 bg-white dark:bg-slate-800 text-gray-400 hover:text-red-500 p-2 rounded-full shadow-lg border border-gray-100 dark:border-slate-700 transition-all hover:scale-110 active:scale-90"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                                                <div className="md:col-span-6">
                                                    <label className="text-[10px] font-bold uppercase opacity-50 mb-1 block">Description</label>
                                                    <input
                                                        type="text"
                                                        placeholder="Item name or service description"
                                                        value={item.name}
                                                        onChange={(e) => updateItem(item.id, "name", e.target.value)}
                                                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 ring-blue-500 outline-none"
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="text-[10px] font-bold uppercase opacity-50 mb-1 block">Quantity</label>
                                                    <input
                                                        type="number"
                                                        value={item.quantity}
                                                        onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 0)}
                                                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 ring-blue-500 outline-none"
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="text-[10px] font-bold uppercase opacity-50 mb-1 block">Unit Price</label>
                                                    <input
                                                        type="number"
                                                        value={item.unitPrice}
                                                        onChange={(e) => updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                                                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 ring-blue-500 outline-none"
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="text-[10px] font-bold uppercase opacity-50 mb-1 block">Total</label>
                                                    <div className="px-4 py-3 text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20 rounded-xl text-right">
                                                        {invoice.currency}{item.total.toLocaleString()}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Charges, Discounts & Summary */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="glass p-6 rounded-2xl shadow-lg space-y-4">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                        <Settings size={20} /> Taxes & Adjustments
                                    </div>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Tax / VAT (%)</label>
                                                <input
                                                    type="number"
                                                    value={invoice.tax}
                                                    onChange={(e) => setInvoice({ ...invoice, tax: parseFloat(e.target.value) || 0 })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                <div className="col-span-2">
                                                    <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Discount</label>
                                                    <input
                                                        type="number"
                                                        value={invoice.discount}
                                                        onChange={(e) => setInvoice({ ...invoice, discount: parseFloat(e.target.value) || 0 })}
                                                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Type</label>
                                                    <button
                                                        onClick={() => setInvoice({ ...invoice, discountType: invoice.discountType === 'percentage' ? 'fixed' : 'percentage' })}
                                                        className="w-full h-[52px] bg-gray-100 dark:bg-slate-800 rounded-xl flex items-center justify-center font-bold hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                                                    >
                                                        {invoice.discountType === 'percentage' ? '%' : invoice.currency}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Shipping Charge</label>
                                                <input
                                                    type="number"
                                                    value={invoice.shipping}
                                                    onChange={(e) => setInvoice({ ...invoice, shipping: parseFloat(e.target.value) || 0 })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Payment Method</label>
                                                <select
                                                    value={invoice.paymentMethod}
                                                    onChange={(e) => setInvoice({ ...invoice, paymentMethod: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none appearance-none"
                                                >
                                                    <option value="Bkash">Bkash</option>
                                                    <option value="Nagad">Nagad</option>
                                                    <option value="Rocket">Rocket</option>
                                                    <option value="Bank Transfer">Bank Transfer</option>
                                                    <option value="Cash">Cash</option>
                                                    <option value="Cards">Credit / Debit Card</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass p-6 rounded-2xl shadow-lg flex flex-col justify-between border-2 border-blue-500/20">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-sm opacity-60 font-medium">
                                            <span>SUBTOTAL</span>
                                            <span>{invoice.currency}{invoice.subtotal.toLocaleString()}</span>
                                        </div>
                                        {invoice.tax > 0 && (
                                            <div className="flex justify-between items-center text-sm opacity-60 font-medium">
                                                <span>TAX ({invoice.tax}%)</span>
                                                <span>{invoice.currency}{((invoice.subtotal * invoice.tax) / 100).toLocaleString()}</span>
                                            </div>
                                        )}
                                        {(invoice.discount > 0) && (
                                            <div className="flex justify-between items-center text-sm font-bold text-red-500">
                                                <span>DISCOUNT {invoice.discountType === 'percentage' ? `(${invoice.discount}%)` : ''}</span>
                                                <span>-{invoice.currency}{(invoice.discountType === 'percentage' ? (invoice.subtotal * invoice.discount) / 100 : invoice.discount).toLocaleString()}</span>
                                            </div>
                                        )}
                                        {invoice.shipping > 0 && (
                                            <div className="flex justify-between items-center text-sm opacity-60 font-medium">
                                                <span>SHIPPING</span>
                                                <span>{invoice.currency}{invoice.shipping.toLocaleString()}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="mt-6 pt-6 border-t-2 border-gray-100 dark:border-slate-800 flex justify-between items-end">
                                        <div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-1">Total Amount</div>
                                            <div className="text-4xl font-black">{invoice.currency}{invoice.grandTotal.toLocaleString()}</div>
                                        </div>
                                        <button
                                            onClick={downloadPDF}
                                            disabled={isExporting}
                                            className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/30"
                                        >
                                            {isExporting ? "Please wait..." : <><Download size={20} /> Generate PDF</>}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Extra Customization */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="glass p-6 rounded-2xl shadow-lg space-y-4">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                        <Palette size={20} /> Design & Styling
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-2 block">Theme</label>
                                            <div className="flex gap-2 p-1 bg-gray-100 dark:bg-slate-800 rounded-xl">
                                                {['light', 'dark', 'minimal'].map((t) => (
                                                    <button
                                                        key={t}
                                                        onClick={() => setInvoice({ ...invoice, theme: t as any })}
                                                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold capitalize transition-all ${invoice.theme === t ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'opacity-50'}`}
                                                    >
                                                        {t}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-2 block">Accent Color</label>
                                            <div className="flex flex-wrap gap-3">
                                                {['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#000000'].map((c) => (
                                                    <button
                                                        key={c}
                                                        onClick={() => setInvoice({ ...invoice, accentColor: c })}
                                                        className={`w-9 h-9 rounded-full border-2 transition-all ${invoice.accentColor === c ? 'scale-110 border-gray-400 shadow-md' : 'border-transparent'}`}
                                                        style={{ backgroundColor: c }}
                                                    />
                                                ))}
                                                <input
                                                    type="color"
                                                    value={invoice.accentColor}
                                                    onChange={(e) => setInvoice({ ...invoice, accentColor: e.target.value })}
                                                    className="w-9 h-9 rounded-full bg-transparent overflow-hidden cursor-pointer border-2 border-gray-100 dark:border-slate-700"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass p-6 rounded-2xl shadow-lg space-y-4">
                                    <div className="flex items-center gap-2 text-blue-600 font-bold border-b border-gray-100 dark:border-slate-800 pb-2 mb-4">
                                        <Layout size={20} /> Static Content
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Notes & Terms</label>
                                            <textarea
                                                value={invoice.notes}
                                                onChange={(e) => setInvoice({ ...invoice, notes: e.target.value })}
                                                className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 h-24 resize-none focus:ring-2 ring-blue-500 outline-none"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Footer Text</label>
                                                <input
                                                    type="text"
                                                    value={invoice.footerText}
                                                    onChange={(e) => setInvoice({ ...invoice, footerText: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase opacity-60 mb-1 block">Signature Label</label>
                                                <input
                                                    type="text"
                                                    value={invoice.signature}
                                                    onChange={(e) => setInvoice({ ...invoice, signature: e.target.value })}
                                                    className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-3 focus:ring-2 ring-blue-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hidden Preview (Outside no-print) */}
                    <div className="fixed top-0 left-[-9999px] pointer-events-none print:relative print:left-0 print:pointer-events-auto">
                        {/* THE INVOICE CONTAINER */}
                        <div
                            ref={previewRef}
                            className="invoice-preview transition-all duration-300"
                            style={{
                                width: '210mm',
                                minHeight: '297mm',
                                padding: '20mm',
                                position: 'relative',
                                backgroundColor: invoice.theme === 'dark' ? '#0f172a' : '#ffffff',
                                color: invoice.theme === 'dark' ? '#ffffff' : '#0f172a',
                            }}
                        >
                            {/* Decorative accent bar */}
                            <div className="absolute top-0 left-0 right-0 h-4" style={{ backgroundColor: invoice.accentColor }}></div>

                            {/* Header */}
                            <div className="flex justify-between items-start mb-12">
                                <div>
                                    {invoice.logo ? (
                                        <img src={invoice.logo} alt="Business Logo" className="max-h-20 mb-4 object-contain" />
                                    ) : (
                                        <div className="text-3xl font-bold mb-4" style={{ color: invoice.accentColor }}>{invoice.businessName}</div>
                                    )}
                                    <div className="text-sm opacity-80 leading-relaxed">
                                        <p className="font-bold text-lg mb-1">{invoice.businessName}</p>
                                        <p className="whitespace-pre-line">{invoice.businessAddress}</p>
                                        <p>{invoice.businessPhone}</p>
                                        <p>{invoice.businessEmail}</p>
                                        <p>{invoice.businessWebsite}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <h2 className="text-5xl font-black uppercase mb-4 tracking-tight" style={{ color: invoice.accentColor }}>
                                        {invoice.headerText}
                                    </h2>
                                    <div className="space-y-1">
                                        <p className="text-sm">
                                            <span className="opacity-60 font-bold mr-2">INVOICE NO:</span>
                                            <span className="font-bold">{invoice.invoiceNumber}</span>
                                        </p>
                                        <p className="text-sm">
                                            <span className="opacity-60 font-bold mr-2">DATE:</span>
                                            <span>{invoice.invoiceDate}</span>
                                        </p>
                                        {invoice.dueDate && (
                                            <p className="text-sm">
                                                <span className="opacity-60 font-bold mr-2">DUE DATE:</span>
                                                <span>{invoice.dueDate}</span>
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Client Info */}
                            <div className="grid grid-cols-2 gap-12 mb-12">
                                <div className="p-6 rounded-2xl" style={{ backgroundColor: invoice.theme === 'dark' ? '#1e293b' : '#f9fafb' }}>
                                    <h3 className="text-xs font-black uppercase opacity-60 mb-4 tracking-widest" style={{ color: invoice.accentColor }}>Bill To:</h3>
                                    <p className="font-bold text-xl mb-1">{invoice.clientName || 'Valued Client'}</p>
                                    <p className="whitespace-pre-line text-sm opacity-80 leading-relaxed">{invoice.clientAddress}</p>
                                    <p className="text-sm mt-2">{invoice.clientPhone}</p>
                                </div>
                                <div className="text-right flex flex-col justify-center">
                                    <h3 className="text-xs font-black uppercase opacity-60 mb-2 tracking-widest" style={{ color: invoice.accentColor }}>Payment Method:</h3>
                                    <p className="text-lg font-bold">{invoice.paymentMethod}</p>
                                </div>
                            </div>

                            {/* Table */}
                            <div className="mb-12">
                                <table className="w-full">
                                    <thead>
                                        <tr style={{ borderBottom: `2px solid ${invoice.theme === 'dark' ? '#334155' : '#e2e8f0'}` }}>
                                            <th className="py-4 text-left font-black uppercase text-xs tracking-widest opacity-60">Description</th>
                                            <th className="py-4 text-center font-black uppercase text-xs tracking-widest opacity-60 w-24">Qty</th>
                                            <th className="py-4 text-right font-black uppercase text-xs tracking-widest opacity-60 w-32">Unit Price</th>
                                            <th className="py-4 text-right font-black uppercase text-xs tracking-widest opacity-60 w-32" style={{ color: invoice.accentColor }}>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoice.items.map((item) => (
                                            <tr key={item.id} style={{ borderBottom: `1px solid ${invoice.theme === 'dark' ? '#1e293b' : '#f1f5f9'}` }}>
                                                <td className="py-6">
                                                    <p className="font-bold text-lg mb-1">{item.name || 'Service/Product Name'}</p>
                                                    <p className="text-sm opacity-60">{item.description}</p>
                                                </td>
                                                <td className="py-6 text-center font-medium">{item.quantity}</td>
                                                <td className="py-6 text-right font-medium">{invoice.currency}{item.unitPrice.toLocaleString()}</td>
                                                <td className="py-6 text-right font-black text-lg">{invoice.currency}{item.total.toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Totals */}
                            <div className="flex justify-end mb-12">
                                <div className="w-72 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="opacity-60 font-bold uppercase">Subtotal</span>
                                        <span className="font-bold">{invoice.currency}{invoice.subtotal.toLocaleString()}</span>
                                    </div>
                                    {invoice.tax > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="opacity-60 font-bold uppercase">Tax ({invoice.tax}%)</span>
                                            <span className="font-bold">{invoice.currency}{((invoice.subtotal * invoice.tax) / 100).toLocaleString()}</span>
                                        </div>
                                    )}
                                    {invoice.discount > 0 && (
                                        <div className="flex justify-between text-sm font-bold uppercase" style={{ color: '#ef4444' }}>
                                            <span>Discount {invoice.discountType === 'percentage' ? `(${invoice.discount}%)` : ''}</span>
                                            <span>-{invoice.currency}{
                                                (invoice.discountType === 'percentage'
                                                    ? (invoice.subtotal * invoice.discount) / 100
                                                    : invoice.discount).toLocaleString()
                                            }</span>
                                        </div>
                                    )}
                                    {invoice.shipping > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="opacity-60 font-bold uppercase">Shipping</span>
                                            <span className="font-bold">{invoice.currency}{invoice.shipping.toLocaleString()}</span>
                                        </div>
                                    )}
                                    <div className="pt-4 flex justify-between items-center mt-4" style={{ borderTop: `2px solid ${invoice.theme === 'dark' ? '#334155' : '#e2e8f0'}` }}>
                                        <span className="font-black text-lg uppercase tracking-widest" style={{ color: invoice.accentColor }}>Total</span>
                                        <span className="font-black text-3xl" style={{ color: invoice.accentColor }}>
                                            {invoice.currency}{invoice.grandTotal.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Area */}
                            <div className="grid grid-cols-2 gap-12 mt-auto">
                                <div className="space-y-6">
                                    {invoice.notes && (
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-widest" style={{ color: invoice.accentColor }}>Notes:</h4>
                                            <p className="text-sm opacity-80 leading-relaxed italic">"{invoice.notes}"</p>
                                        </div>
                                    )}
                                    <div className="text-[10px] opacity-40 font-bold uppercase tracking-widest pt-8" style={{ borderTop: `1px solid ${invoice.theme === 'dark' ? '#1e293b' : '#e2e8f0'}` }}>
                                        Generated using WebTurex Invoice Generator
                                    </div>
                                </div>
                                <div className="flex flex-col items-end justify-end">
                                    <div className="w-48 pt-3 text-center" style={{ borderTop: `2px solid ${invoice.theme === 'dark' ? '#334155' : '#e2e8f0'}` }}>
                                        <p className="text-xs font-black uppercase opacity-60 tracking-widest">{invoice.signature}</p>
                                    </div>
                                    <p className="text-lg font-bold mt-4">{invoice.businessName}</p>
                                    <p className="text-[10px] opacity-60 mt-8 font-medium italic">{invoice.footerText}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Success Modal */}
                <AnimatePresence>
                    {showSuccessModal && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center"
                            >
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle size={40} />
                                </div>
                                <h2 className="text-2xl font-bold mb-2">Invoice Ready!</h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-8">
                                    Your professional invoice has been generated successfully.
                                </p>

                                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl mb-8 border border-blue-100 dark:border-blue-800">
                                    <h3 className="font-bold text-blue-600 dark:text-blue-400 mb-2">Need a Professional Website?</h3>
                                    <p className="text-sm mb-4">Grow your business with a premium E-commerce or Portfolio website from WebTurex.</p>
                                    <Link
                                        href="https://wa.me/8801618025374"
                                        target="_blank"
                                        className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all hover:scale-105"
                                    >
                                        <MessageCircle size={18} /> Contact WebTurex
                                    </Link>
                                </div>

                                <button
                                    onClick={() => setShowSuccessModal(false)}
                                    className="w-full py-3 text-sm font-semibold opacity-60 hover:opacity-100 transition-opacity"
                                >
                                    Close
                                </button>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
            <Footer />
            <WhatsAppFloating />

            {/* Styles for Printing */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    nav, .no-print, button, .custom-scrollbar {
                        display: none !important;
                    }
                    body {
                        background: white !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        cursor: auto !important;
                    }
                    .invoice-preview {
                        width: 210mm !important;
                        height: 297mm !important;
                        margin: 0 !important;
                        padding: 20mm !important;
                        box-shadow: none !important;
                        transform: scale(1) !important;
                        margin-bottom: 0 !important;
                        position: absolute !important;
                        top: 0 !important;
                        left: 0 !important;
                    }
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 10px;
                }
                .dark .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #334155;
                }
            ` }} />
        </main>
    );
}
