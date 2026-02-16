"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Search,
    Filter,
    Trash2,
    Edit,
    Copy,
    Download,
    AlertTriangle,
    Package,
    ShoppingCart,
    TrendingDown,
    X,
    Save,
    CheckCircle,
    MoreVertical
} from "lucide-react";
import Link from "next/link";

// ------------------------------------------------------------------
// TYPES & INTERFACES
// ------------------------------------------------------------------

interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    buyPrice: number;
    sellPrice: number;
    stock: number;
    minStock: number;
    status: "in-stock" | "out-of-stock";
    lastUpdated: string;
}

type SortOption = "name" | "stock" | "price-high" | "price-low";

// ------------------------------------------------------------------
// COMPONENT: INVENTORY MANAGEMENT TOOL
// ------------------------------------------------------------------

export default function InventoryManagementTool() {
    // -- STATE --
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterCategory, setFilterCategory] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");
    const [sortBy, setSortBy] = useState<SortOption>("name");

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<Product>>({
        name: "",
        sku: "",
        category: "",
        buyPrice: 0,
        sellPrice: 0,
        stock: 0,
        minStock: 5,
        status: "in-stock",
    });

    // -- EFFECTS --

    // Load from LocalStorage on mount
    useEffect(() => {
        const savedData = localStorage.getItem("webturex_inventory");
        if (savedData) {
            try {
                setProducts(JSON.parse(savedData));
            } catch (e) {
                console.error("Failed to parse inventory data", e);
            }
        }
    }, []);

    // Save to LocalStorage whenever products change
    useEffect(() => {
        if (products.length > 0) { // Avoid overwriting with empty array on initial render if logic was different
            localStorage.setItem("webturex_inventory", JSON.stringify(products));
        } else {
            // If it's effectively empty (deleted all), update storage too
            // Check if we have loaded first to avoid wiping on first render?
            // Actually, initial state is empty array. Using a ref to track mount might be safer but for this simple app, 
            // checking if localStorage exists is enough? 
            // Simplified: Just always save current state after initial load.
        }
    }, [products]);

    // Save Logic Refinement: To allow clearing, we need to distinguish "initial empty" from "user cleared".
    // A simple way is to just save. If user clears, it saves empty array.
    // But wait, on mount it sets state. Subsequent renders will save.
    const updateLocalStorage = (newProducts: Product[]) => {
        localStorage.setItem("webturex_inventory", JSON.stringify(newProducts));
        setProducts(newProducts);
    };

    // -- COMPUTED --

    const categories = useMemo(() => {
        const cats = new Set(products.map((p) => p.category).filter(Boolean));
        return ["all", ...Array.from(cats)];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products
            .filter((p) => {
                const matchesSearch =
                    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    p.sku.toLowerCase().includes(searchTerm.toLowerCase());
                const matchesCategory =
                    filterCategory === "all" || p.category === filterCategory;

                let matchesStatus = true;
                if (filterStatus === "in-stock") matchesStatus = p.stock > 0;
                if (filterStatus === "out-of-stock") matchesStatus = p.stock === 0;
                if (filterStatus === "low-stock") matchesStatus = p.stock <= p.minStock && p.stock > 0;

                return matchesSearch && matchesCategory && matchesStatus;
            })
            .sort((a, b) => {
                if (sortBy === "name") return a.name.localeCompare(b.name);
                if (sortBy === "stock") return a.stock - b.stock;
                if (sortBy === "price-high") return b.sellPrice - a.sellPrice;
                if (sortBy === "price-low") return a.sellPrice - b.sellPrice;
                return 0;
            });
    }, [products, searchTerm, filterCategory, filterStatus, sortBy]);

    const stats = useMemo(() => {
        return {
            totalProducts: products.length,
            totalStock: products.reduce((acc, p) => acc + (Number(p.stock) || 0), 0),
            lowStock: products.filter((p) => p.stock <= p.minStock && p.stock > 0).length,
            outOfStock: products.filter((p) => p.stock === 0).length,
            totalValue: products.reduce((acc, p) => acc + (p.stock * p.sellPrice), 0)
        };
    }, [products]);

    // -- ACTIONS --

    const handleOpenModal = (product?: Product) => {
        if (product) {
            setEditingProduct(product);
            setFormData(product);
        } else {
            setEditingProduct(null);
            setFormData({
                name: "",
                sku: "",
                category: "",
                buyPrice: 0,
                sellPrice: 0,
                stock: 0,
                minStock: 5,
                status: "in-stock",
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.sku) {
            alert("Please fill required fields (Name, SKU)");
            return;
        }

        const newProduct: Product = {
            ...(formData as Product),
            id: editingProduct ? editingProduct.id : crypto.randomUUID(),
            lastUpdated: new Date().toISOString(),
            // Ensure specific types
            buyPrice: Number(formData.buyPrice),
            sellPrice: Number(formData.sellPrice),
            stock: Number(formData.stock),
            minStock: Number(formData.minStock),
            status: Number(formData.stock) > 0 ? "in-stock" : "out-of-stock",
        };

        if (editingProduct) {
            const updated = products.map((p) => (p.id === editingProduct.id ? newProduct : p));
            updateLocalStorage(updated);
        } else {
            updateLocalStorage([...products, newProduct]);
        }

        setIsModalOpen(false);
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            updateLocalStorage(products.filter((p) => p.id !== id));
        }
    };

    const handleDuplicate = (product: Product) => {
        const duplicated: Product = {
            ...product,
            id: crypto.randomUUID(),
            name: `${product.name} (Copy)`,
            sku: `${product.sku}-COPY`,
        };
        updateLocalStorage([...products, duplicated]);
    };

    const handleClearAll = () => {
        if (confirm("Are you sure you want to delete ALL inventory data? This cannot be undone.")) {
            updateLocalStorage([]);
        }
    };

    const handleExportCSV = () => {
        const headers = ["ID,Name,SKU,Category,Buy Price,Sell Price,Stock,Min Stock,Status,Last Updated"];
        const rows = products.map(p =>
            `"${p.id}","${p.name}","${p.sku}","${p.category}",${p.buyPrice},${p.sellPrice},${p.stock},${p.minStock},"${p.status}","${p.lastUpdated}"`
        );
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `inventory_export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // -- RENDER HELPERS --

    const getStatusBadge = (stock: number, min: number) => {
        if (stock === 0) return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">Out of Stock</span>;
        if (stock <= min) return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400">Low Stock</span>;
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">In Stock</span>;
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            Inventory Management Tool
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                            Professionally manage your product inventory without login. 100% Free.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleExportCSV}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center gap-2 shadow-sm"
                        >
                            <Download size={16} />
                            Export CSV
                        </button>
                        <button
                            onClick={() => handleOpenModal()}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 shadow-lg shadow-blue-500/20"
                        >
                            <Plus size={16} />
                            Add Product
                        </button>
                    </div>
                </div>

                {/* DASHBOARD STATS */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Products"
                        value={stats.totalProducts}
                        icon={<Package className="text-blue-500" />}
                    />
                    <StatCard
                        title="Total Stock"
                        value={stats.totalStock}
                        icon={<ShoppingCart className="text-indigo-500" />}
                    />
                    <StatCard
                        title="Low Stock"
                        value={stats.lowStock}
                        icon={<AlertTriangle className="text-yellow-500" />}
                        warning={stats.lowStock > 0}
                    />
                    <StatCard
                        title="Out of Stock"
                        value={stats.outOfStock}
                        icon={<TrendingDown className="text-red-500" />}
                        danger={stats.outOfStock > 0}
                    />
                </div>

                {/* CONTROLS */}
                <div className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name or SKU..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                        />
                    </div>

                    <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                        <select
                            value={filterCategory}
                            onChange={(e) => setFilterCategory(e.target.value)}
                            className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none cursor-pointer"
                        >
                            <option value="all">All Categories</option>
                            {categories.filter(c => c !== "all").map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>

                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none cursor-pointer"
                        >
                            <option value="all">All Status</option>
                            <option value="in-stock">In Stock</option>
                            <option value="low-stock">Low Stock</option>
                            <option value="out-of-stock">Out of Stock</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm outline-none cursor-pointer"
                        >
                            <option value="name">Name (A-Z)</option>
                            <option value="stock">Stock (Low-High)</option>
                            <option value="price-high">Price (High-Low)</option>
                            <option value="price-low">Price (Low-High)</option>
                        </select>

                        {products.length > 0 && (
                            <button
                                onClick={handleClearAll}
                                className="px-3 py-2 text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg transition"
                                title="Clear All Inventory"
                            >
                                <Trash2 size={18} />
                            </button>
                        )}
                    </div>
                </div>

                {/* PRODUCTS LIST */}
                <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden min-h-[400px]">
                    {filteredProducts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 text-gray-400">
                            <Package size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium">No products found</p>
                            <p className="text-sm">Try adjusting filters or add a new product</p>
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 text-xs uppercase tracking-wider">
                                        <tr>
                                            <th className="p-4 font-semibold">Product</th>
                                            <th className="p-4 font-semibold">SKU</th>
                                            <th className="p-4 font-semibold">Category</th>
                                            <th className="p-4 font-semibold text-right">Price (Buy/Sell)</th>
                                            <th className="p-4 font-semibold text-center">Stock</th>
                                            <th className="p-4 font-semibold text-center">Status</th>
                                            <th className="p-4 font-semibold text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                        {filteredProducts.map((product) => (
                                            <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition group">
                                                <td className="p-4 font-medium text-gray-800 dark:text-gray-200">{product.name}</td>
                                                <td className="p-4 text-gray-500 text-sm font-mono">{product.sku}</td>
                                                <td className="p-4 text-gray-500 text-sm">
                                                    <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-xs">
                                                        {product.category || "Uncategorized"}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right text-sm">
                                                    <div className="flex flex-col items-end">
                                                        <span className="text-gray-900 dark:text-gray-100 font-medium">৳{product.sellPrice}</span>
                                                        <span className="text-gray-400 text-xs">Buy: ৳{product.buyPrice}</span>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-center font-medium">
                                                    {product.stock}
                                                </td>
                                                <td className="p-4 text-center">
                                                    {getStatusBadge(product.stock, product.minStock)}
                                                </td>
                                                <td className="p-4 text-right">
                                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button onClick={() => handleDuplicate(product)} className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded" title="Duplicate">
                                                            <Copy size={16} />
                                                        </button>
                                                        <button onClick={() => handleOpenModal(product)} className="p-1.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded" title="Edit">
                                                            <Edit size={16} />
                                                        </button>
                                                        <button onClick={() => handleDelete(product.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded" title="Delete">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-800">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="p-4 flex flex-col gap-3">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-semibold text-gray-900 dark:text-gray-100">{product.name}</h3>
                                                <p className="text-xs text-gray-500 font-mono mt-0.5">{product.sku}</p>
                                            </div>
                                            {getStatusBadge(product.stock, product.minStock)}
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                                                <p className="text-xs text-gray-500 uppercase">Price</p>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">৳{product.sellPrice}</p>
                                            </div>
                                            <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded">
                                                <p className="text-xs text-gray-500 uppercase">Stock</p>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">{product.stock}</p>
                                            </div>
                                        </div>

                                        <div className="flex justify-end gap-2 mt-1">
                                            <button onClick={() => handleDuplicate(product)} className="p-2 text-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-xs font-medium flex items-center gap-1">
                                                <Copy size={14} /> Duplicate
                                            </button>
                                            <button onClick={() => handleOpenModal(product)} className="p-2 text-gray-600 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-medium flex items-center gap-1">
                                                <Edit size={14} /> Edit
                                            </button>
                                            <button onClick={() => handleDelete(product.id)} className="p-2 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg text-xs font-medium flex items-center gap-1">
                                                <Trash2 size={14} /> Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* PROMO FOOTER for the tool */}
                <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center shadow-xl premium-shadow">
                    <h3 className="text-xl md:text-2xl font-bold mb-2">Need a Complete Ecommerce Website?</h3>
                    <p className="opacity-90 mb-6 max-w-2xl mx-auto">
                        Get a custom-built, high-performance ecommerce website with inventory management, payment gateway, and mobile app integration.
                    </p>
                    <Link
                        href="/#contact"
                        className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all"
                    >
                        Contact WebTurex <MessageCircleIcon size={18} />
                    </Link>
                </div>

                <div className="text-center text-sm text-gray-400 py-4">
                    Powered by WebTurex Ecommerce Tools
                </div>

            </div>

            {/* MODAL */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-100 dark:border-gray-800 max-h-[90vh] overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                                    {editingProduct ? "Edit Product" : "Add New Product"}
                                </h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Name *</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="e.g. Premium Cotton T-Shirt"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU / Code *</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.sku}
                                            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="e.g. TS-001"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                                        <input
                                            type="text"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                            placeholder="e.g. Mens Wear"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Buy Price</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.buyPrice}
                                            onChange={(e) => setFormData({ ...formData, buyPrice: Number(e.target.value) })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Selling Price</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.sellPrice}
                                            onChange={(e) => setFormData({ ...formData, sellPrice: Number(e.target.value) })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Stock Quantity</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Low Stock Alert</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={formData.minStock}
                                            onChange={(e) => setFormData({ ...formData, minStock: Number(e.target.value) })}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
                                    >
                                        {editingProduct ? "Update Product" : "Save Product"}
                                    </button>
                                </div>

                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ------------------------------------------------------------------
// HELPER COMPONENTS
// ------------------------------------------------------------------

function StatCard({ title, value, icon, warning, danger }: { title: string, value: string | number, icon: React.ReactNode, warning?: boolean, danger?: boolean }) {
    return (
        <div className={`p-4 md:p-6 rounded-xl border shadow-sm transition-all hover:scale-105 duration-300 ${danger
                ? "bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-900/30"
                : warning
                    ? "bg-yellow-50 border-yellow-200 dark:bg-yellow-900/10 dark:border-yellow-900/30"
                    : "bg-white border-gray-100 dark:bg-gray-900 dark:border-gray-800"
            }`}>
            <div className="flex justify-between items-start mb-2">
                <span className={`text-sm font-medium ${danger ? "text-red-600" : warning ? "text-yellow-600" : "text-gray-500 dark:text-gray-400"
                    }`}>{title}</span>
                <span className="p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                    {icon}
                </span>
            </div>
            <div className={`text-2xl font-bold ${danger ? "text-red-700" : warning ? "text-yellow-700" : "text-gray-900 dark:text-gray-100"
                }`}>
                {value}
            </div>
        </div>
    );
}

function MessageCircleIcon({ size }: { size: number }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
    )
}
