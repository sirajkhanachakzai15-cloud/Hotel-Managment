import React, { useState } from 'react';
import { Search, AlertTriangle, CheckCircle, Package, AlertCircle, ShoppingCart, Truck, Minus, Plus, FileText, Check, X, Printer, ClipboardList } from 'lucide-react';
import { InventoryItem } from '../types';
import { INITIAL_INVENTORY } from '../services/api';

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [cart, setCart] = useState<{item: InventoryItem, quantity: number}[]>([]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastOrderDate, setLastOrderDate] = useState<Date | null>(null);

  // Logic to identify at-risk items
  const lowStockItems = items.filter(i => i.stock <= i.threshold);
  
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Vegetables', 'Meat', 'Dairy', 'Dry Goods', 'Beverages'];

  const addToPo = (item: InventoryItem) => {
    const existing = cart.find(c => c.item.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.item.id === item.id ? {...c, quantity: c.quantity + 1} : c));
    } else {
      setCart([...cart, { item, quantity: 1 }]);
    }
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(cart.map(c => {
      if (c.item.id === id) {
        return { ...c, quantity: Math.max(1, c.quantity + delta) };
      }
      return c;
    }));
  };

  const removeCartItem = (id: string) => {
    setCart(cart.filter(c => c.item.id !== id));
  };

  const calculateTotalCost = () => {
    return cart.reduce((total, c) => total + (c.item.pricePerUnit * c.quantity), 0);
  };

  const handleCreatePO = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
        setIsCheckingOut(false);
        setLastOrderDate(new Date());
        
        // Simulate restocking in local state
        const newItems = [...items];
        cart.forEach(c => {
            const index = newItems.findIndex(i => i.id === c.item.id);
            if(index >= 0) {
                newItems[index].stock += c.quantity;
            }
        });
        setItems(newItems);
        setShowInvoice(true); // Open the printable invoice
    }, 1500);
  };

  const handleCloseInvoice = () => {
      setShowInvoice(false);
      setCart([]);
  };

  return (
    <div className="flex flex-col xl:flex-row h-[calc(100vh-8rem)] gap-6 animate-fade-in">
      
      {/* LEFT: Inventory Management */}
      <div className="flex-1 flex flex-col min-h-0 space-y-6">
        
        {/* Header & Stats */}
        <div className="flex flex-col md:flex-row gap-4">
             <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                    <Package size={24} />
                </div>
                <div>
                    <p className="text-sm text-slate-500">Total Items</p>
                    <p className="text-xl font-bold text-slate-900">{items.length} SKUs</p>
                </div>
             </div>
             
             <div className={`flex-1 p-4 rounded-xl border shadow-sm flex items-center gap-4 ${lowStockItems.length > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                <div className={`p-3 rounded-lg ${lowStockItems.length > 0 ? 'bg-red-200 text-red-700' : 'bg-green-200 text-green-700'}`}>
                    {lowStockItems.length > 0 ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
                </div>
                <div>
                    <p className={`text-sm ${lowStockItems.length > 0 ? 'text-red-600' : 'text-green-600'}`}>Attention Needed</p>
                    <p className={`text-xl font-bold ${lowStockItems.length > 0 ? 'text-red-900' : 'text-green-900'}`}>
                        {lowStockItems.length > 0 ? `${lowStockItems.length} Low Stock` : 'All Good'}
                    </p>
                </div>
             </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
             <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search grocery items..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
             </div>
             <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilterCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                            filterCategory === cat 
                            ? 'bg-slate-900 text-white' 
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
             </div>
        </div>

        {/* Inventory List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 overflow-hidden flex flex-col">
            <div className="overflow-y-auto flex-1">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 sticky top-0 z-10">
                        <tr className="text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                            <th className="px-6 py-4 font-semibold">Item Name</th>
                            <th className="px-6 py-4 font-semibold">Category</th>
                            <th className="px-6 py-4 font-semibold w-1/4">Stock Level</th>
                            <th className="px-6 py-4 font-semibold">Price/Unit</th>
                            <th className="px-6 py-4 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredItems.map(item => {
                            const stockPercent = Math.min(100, (item.stock / (item.threshold * 3)) * 100);
                            const isLow = item.stock <= item.threshold;
                            
                            return (
                                <tr key={item.id} className={`group transition-colors ${isLow ? 'bg-red-50/30' : 'hover:bg-slate-50'}`}>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-slate-900">{item.name}</span>
                                            <span className="text-xs text-slate-400">Supplier: {item.supplier}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className={`font-bold ${isLow ? 'text-red-600' : 'text-slate-700'}`}>
                                                    {item.stock} {item.unit}
                                                </span>
                                                {isLow && <span className="text-red-500 flex items-center gap-1"><AlertCircle size={10} /> Low Stock</span>}
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-red-500' : 'bg-green-500'}`} 
                                                    style={{ width: `${stockPercent}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">
                                        ${item.pricePerUnit.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button 
                                            onClick={() => addToPo(item)}
                                            className="text-amber-600 hover:text-amber-700 font-medium text-sm flex items-center justify-end gap-1 hover:bg-amber-50 px-3 py-1.5 rounded-lg transition-colors ml-auto"
                                        >
                                            <ShoppingCart size={16} />
                                            Restock
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {filteredItems.length === 0 && (
                     <div className="p-8 text-center text-slate-400">No items found matching your filters.</div>
                )}
            </div>
        </div>
      </div>

      {/* RIGHT: Purchase Order / Billing System */}
      <div className="w-full xl:w-96 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden h-auto xl:h-full">
         <div className="p-4 border-b border-slate-100 bg-slate-50">
             <h2 className="font-bold text-slate-900 flex items-center gap-2">
                 <Truck className="text-amber-500" />
                 Purchase Order (Billing)
             </h2>
             <p className="text-xs text-slate-500 mt-1">Create invoice for suppliers</p>
         </div>

         <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {cart.length === 0 ? (
                 <div className="h-48 xl:h-full flex flex-col items-center justify-center text-slate-400 text-center p-6">
                     <ShoppingCart size={48} className="opacity-20 mb-2" />
                     <p>Select items from the inventory list to create a restock order.</p>
                 </div>
             ) : (
                 cart.map((c, idx) => (
                     <div key={idx} className="flex flex-col p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                         <div className="flex justify-between items-start mb-2">
                             <div>
                                 <p className="font-medium text-slate-800">{c.item.name}</p>
                                 <p className="text-xs text-slate-500">From: {c.item.supplier}</p>
                             </div>
                             <button onClick={() => removeCartItem(c.item.id)} className="text-slate-400 hover:text-red-500"><X size={16}/></button>
                         </div>
                         <div className="flex justify-between items-center">
                             <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-2 py-1">
                                 <button onClick={() => updateCartQty(c.item.id, -1)} className="text-slate-500 hover:text-slate-800"><Minus size={14}/></button>
                                 <span className="text-sm font-medium w-4 text-center">{c.quantity}</span>
                                 <button onClick={() => updateCartQty(c.item.id, 1)} className="text-slate-500 hover:text-slate-800"><Plus size={14}/></button>
                             </div>
                             <p className="font-semibold text-slate-900">${(c.item.pricePerUnit * c.quantity).toFixed(2)}</p>
                         </div>
                     </div>
                 ))
             )}
         </div>

         <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3">
             <div className="flex justify-between text-sm text-slate-600">
                 <span>Items Count</span>
                 <span>{cart.reduce((acc, c) => acc + c.quantity, 0)} units</span>
             </div>
             <div className="flex justify-between font-bold text-lg text-slate-900 pt-2 border-t border-slate-200">
                 <span>Estimated Cost</span>
                 <span>${calculateTotalCost().toFixed(2)}</span>
             </div>
             
             <button 
                onClick={handleCreatePO}
                disabled={cart.length === 0 || isCheckingOut}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
                {isCheckingOut ? (
                    <span>Processing...</span>
                ) : (
                    <>
                        <FileText size={18} />
                        Generate & Send PO
                    </>
                )}
             </button>
         </div>
      </div>

      {/* Invoice Modal */}
      {showInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
             <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
                 {/* Header (No Print) */}
                 <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 no-print">
                     <h3 className="font-bold text-slate-900 flex items-center gap-2">
                         <ClipboardList className="text-amber-500" />
                         Purchase Order Generated
                     </h3>
                     <button onClick={handleCloseInvoice} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                 </div>

                 {/* Printable Invoice */}
                 <div className="printable-content p-8 flex-1 overflow-y-auto bg-white">
                     <div className="flex justify-between items-start border-b border-slate-200 pb-8 mb-8">
                         <div>
                            <h2 className="text-2xl font-bold text-slate-900">Purchase Order</h2>
                            <p className="text-slate-500 mt-1">PO #{Date.now()}</p>
                         </div>
                         <div className="text-right">
                             <div className="font-bold text-slate-900 text-lg">LuxStay Management</div>
                             <p className="text-sm text-slate-500">123 Luxury Ave, Beverly Hills</p>
                             <p className="text-sm text-slate-500">Inventory Dept.</p>
                         </div>
                     </div>

                     <div className="grid grid-cols-2 gap-8 mb-8">
                         <div>
                             <h4 className="font-bold text-slate-700 text-sm uppercase mb-2">Vendor Info</h4>
                             <p className="text-sm text-slate-600">Multiple Suppliers</p>
                             <p className="text-sm text-slate-600">Standard Procurement</p>
                         </div>
                         <div className="text-right">
                             <h4 className="font-bold text-slate-700 text-sm uppercase mb-2">Order Details</h4>
                             <p className="text-sm text-slate-600">Date: {lastOrderDate?.toLocaleDateString()}</p>
                             <p className="text-sm text-slate-600">Authorized By: Admin User</p>
                         </div>
                     </div>

                     <table className="w-full text-left mb-8">
                         <thead>
                             <tr className="border-b-2 border-slate-200">
                                 <th className="py-2 font-bold text-slate-700 text-sm">Item Description</th>
                                 <th className="py-2 font-bold text-slate-700 text-sm">Supplier</th>
                                 <th className="py-2 font-bold text-slate-700 text-sm text-right">Qty</th>
                                 <th className="py-2 font-bold text-slate-700 text-sm text-right">Unit Price</th>
                                 <th className="py-2 font-bold text-slate-700 text-sm text-right">Total</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-100">
                             {cart.map((c, i) => (
                                 <tr key={i}>
                                     <td className="py-3 text-slate-800 text-sm">{c.item.name}</td>
                                     <td className="py-3 text-slate-600 text-sm">{c.item.supplier}</td>
                                     <td className="py-3 text-slate-600 text-sm text-right">{c.quantity}</td>
                                     <td className="py-3 text-slate-600 text-sm text-right">${c.item.pricePerUnit.toFixed(2)}</td>
                                     <td className="py-3 text-slate-800 text-sm font-medium text-right">${(c.item.pricePerUnit * c.quantity).toFixed(2)}</td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>

                     <div className="flex justify-end border-t border-slate-200 pt-4">
                         <div className="w-48">
                             <div className="flex justify-between text-slate-600 text-sm mb-2">
                                 <span>Subtotal</span>
                                 <span>${calculateTotalCost().toFixed(2)}</span>
                             </div>
                             <div className="flex justify-between text-slate-900 font-bold text-lg pt-2 border-t border-slate-200">
                                 <span>Total Approved</span>
                                 <span>${calculateTotalCost().toFixed(2)}</span>
                             </div>
                         </div>
                     </div>
                     
                     <div className="mt-12 pt-8 border-t border-slate-200">
                         <div className="flex justify-between items-end">
                             <div>
                                 <p className="font-bold text-slate-900 mb-8 border-b border-black w-48"></p>
                                 <p className="text-xs text-slate-500 uppercase tracking-wide">Authorized Signature</p>
                             </div>
                             <div className="text-right text-xs text-slate-400">
                                 <p>Generated by LuxStay System</p>
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* Footer Actions (No Print) */}
                 <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3 no-print">
                     <button 
                         onClick={handleCloseInvoice}
                         className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                     >
                         Close
                     </button>
                     <button 
                         onClick={() => window.print()}
                         className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                     >
                         <Printer size={18} />
                         Print Invoice
                     </button>
                 </div>
             </div>
        </div>
      )}
    </div>
  );
}