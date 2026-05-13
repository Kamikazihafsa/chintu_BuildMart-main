"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package, ShoppingBag, TrendingUp, Star, Plus, Eye, Edit, Trash2,
  Bell, Settings, BarChart3, Users, Truck, CheckCircle, Clock, XCircle
} from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { FEATURED_PRODUCTS } from "@/lib/data";

const STATS = [
  { label: "Total Products", value: "24", icon: Package, color: "bg-blue-50 text-blue-600", change: "+3 this month" },
  { label: "Total Orders", value: "156", icon: ShoppingBag, color: "bg-green-50 text-green-600", change: "+12 this week" },
  { label: "Revenue (Month)", value: "UGX 4.2M", icon: TrendingUp, color: "bg-yellow-50 text-yellow-600", change: "+18% vs last month" },
  { label: "Avg. Rating", value: "4.7", icon: Star, color: "bg-purple-50 text-purple-600", change: "Based on 89 reviews" },
];

const RECENT_ORDERS = [
  { id: "ORD-001", customer: "John Mukasa", product: "Hima Cement 50kg x 20", amount: 560000, status: "delivered", date: "Today" },
  { id: "ORD-002", customer: "Sarah Namukasa", product: "River Sand 2 Tons", amount: 240000, status: "processing", date: "Yesterday" },
  { id: "ORD-003", customer: "Robert Ssemakula", product: "Y12 Rebar x 50", amount: 4250000, status: "pending", date: "2 days ago" },
  { id: "ORD-004", customer: "Grace Atim", product: "Iron Sheets x 30", amount: 1350000, status: "shipped", date: "3 days ago" },
];

const statusConfig = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-600 bg-yellow-50 border-yellow-200" },
  processing: { label: "Processing", icon: Package, color: "text-blue-600 bg-blue-50 border-blue-200" },
  shipped: { label: "Shipped", icon: Truck, color: "text-purple-600 bg-purple-50 border-purple-200" },
  delivered: { label: "Delivered", icon: CheckCircle, color: "text-green-600 bg-green-50 border-green-200" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-600 bg-red-50 border-red-200" },
};

export default function SupplierDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const navItems = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Supplier header */}
      <div className="bg-[#1a2332] text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-black text-[#1a2332]">
              K
            </div>
            <div>
              <div className="font-bold">Kampala Building Supplies</div>
              <div className="text-xs text-gray-400 flex items-center gap-1">
                <CheckCircle size={11} className="text-green-400" />
                Verified Supplier
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-white/10 rounded-lg transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full" />
            </button>
            <Link href="/" className="text-xs text-gray-400 hover:text-white">
              ← Back to Store
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile tab bar */}
      <div className="md:hidden bg-white border-b border-gray-200 overflow-x-auto">
        <div className="flex px-4 gap-1 py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === item.id ? "bg-yellow-400 text-[#1a2332]" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar — hidden on mobile, shown on md+ */}
          <aside className="w-52 shrink-0 hidden md:block">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-colors ${
                    activeTab === item.id
                      ? "bg-yellow-400 text-[#1a2332]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                    <stat.icon size={20} />
                  </div>
                  <div className="text-2xl font-black text-[#1a2332]">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.change}</div>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <div className="flex gap-3 mb-6">
              <Link
                href="/supplier/products/new"
                className="btn-yellow px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold"
              >
                <Plus size={16} />
                Add New Product
              </Link>
              <button className="btn-navy px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm">
                <Eye size={16} />
                View My Shop
              </button>
            </div>

            {/* Products table */}
            <div className="bg-white rounded-xl border border-gray-200 mb-6">
              <div className="flex items-center justify-between p-5 border-b border-gray-200">
                <h2 className="font-black text-[#1a2332]">My Products</h2>
                <Link href="/supplier/products/new" className="text-yellow-600 text-sm font-bold hover:text-yellow-700">
                  + Add Product
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                      <th className="text-left px-5 py-3">Product</th>
                      <th className="text-left px-5 py-3">Price</th>
                      <th className="text-left px-5 py-3">Stock</th>
                      <th className="text-left px-5 py-3">Rating</th>
                      <th className="text-left px-5 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FEATURED_PRODUCTS.slice(0, 5).map((product) => (
                      <tr key={product.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0"
                              style={{ backgroundImage: `url(${product.image})` }}
                            />
                            <div>
                              <div className="text-sm font-bold text-[#1a2332] line-clamp-1">{product.name}</div>
                              <div className="text-xs text-gray-500">{product.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm font-bold text-[#1a2332]">
                          {formatPrice(product.price)}
                          <div className="text-xs text-gray-400 font-normal">/{product.unit}</div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            In Stock
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1 text-sm">
                            <Star size={12} className="star-filled fill-current" />
                            <span className="font-bold">{product.rating}</span>
                            <span className="text-gray-400">({product.reviews})</span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit size={14} />
                            </button>
                            <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="flex items-center justify-between p-5 border-b border-gray-200">
                <h2 className="font-black text-[#1a2332]">Recent Orders</h2>
                <button className="text-yellow-600 text-sm font-bold hover:text-yellow-700">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                      <th className="text-left px-5 py-3">Order ID</th>
                      <th className="text-left px-5 py-3">Customer</th>
                      <th className="text-left px-5 py-3">Product</th>
                      <th className="text-left px-5 py-3">Amount</th>
                      <th className="text-left px-5 py-3">Status</th>
                      <th className="text-left px-5 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_ORDERS.map((order) => {
                      const status = statusConfig[order.status as keyof typeof statusConfig];
                      return (
                        <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50">
                          <td className="px-5 py-4 text-sm font-bold text-yellow-600">{order.id}</td>
                          <td className="px-5 py-4 text-sm font-semibold text-[#1a2332]">{order.customer}</td>
                          <td className="px-5 py-4 text-sm text-gray-600 max-w-xs truncate">{order.product}</td>
                          <td className="px-5 py-4 text-sm font-bold text-[#1a2332]">{formatPrice(order.amount)}</td>
                          <td className="px-5 py-4">
                            <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${status.color}`}>
                              <status.icon size={11} />
                              {status.label}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs text-gray-500">{order.date}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
