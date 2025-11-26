import React, { useState } from 'react';
import { MenuItem, Order } from '../types';
import { INITIAL_MENU, INITIAL_ORDERS } from '../services/api';
import { Search, ShoppingBag, Minus, Plus, ChefHat, Clock, CreditCard, Receipt, Printer, CheckCircle, X, Smile } from 'lucide-react';

export default function RestaurantPOS() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Billing States
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const categories = ['All', 'Starter', 'Main', 'Dessert', 'Drink'];

  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (indexToRemove: number) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newOrder: Order = {
      id: `o${Date.now()}`,
      tableId: Math.floor(Math.random() * 10) + 1, // Mock table selection
      items: [...cart],
      total: cartTotal,
      status: 'Pending',
      timestamp: new Date()
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
  };

  const handleOpenBill = (order: Order) => {
    setSelectedOrder(order);
    setPaymentSuccess(false);
  };

  const handleProcessPayment = () => {
    setIsPaymentProcessing(true);
    // Simulate API call
    setTimeout(() => {
        setIsPaymentProcessing(false);
        setPaymentSuccess(true);
        // Update order status in local state
        if (selectedOrder) {
            setOrders(orders.map(o => o.id === selectedOrder.id ? { ...o, status: 'Paid' } : o));
        }
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredMenu = INITIAL_MENU.filter(item => 
    (activeCategory === 'All' || item.category === activeCategory) &&
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6">
      
      {/* Menu Section - Scrollable */}
      <div className="flex-1 flex flex-col min-h-0 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden no-print">
        <div className="p-4 border-b border-slate-100 space-y-4">
           <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Menu</h2>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search dishes..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
           </div>
           <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
              {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                        activeCategory === cat 
                        ? 'bg-amber-500 text-white' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                >
                    {cat}
                </button>
              ))}
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredMenu.map(item => (
                    <div key={item.id} className="bg-white border border-slate-100 rounded-xl p-3 flex gap-3 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => addToCart(item)}>
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex flex-col justify-between flex-1">
                            <div>
                                <h3 className="font-semibold text-slate-800 line-clamp-1">{item.name}</h3>
                                <p className="text-xs text-slate-500">{item.category}</p>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="font-bold text-amber-600">${item.price}</span>
                                <button className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                                    <Plus size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Sidebar: Cart & Active Orders */}
      <div className="w-full lg:w-96 flex flex-col gap-6 h-full overflow-hidden no-print">
        
        {/* Current Order Cart */}
        <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                    <ShoppingBag size={20} className="text-amber-500" />
                    New Order
                </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2">
                        <ShoppingBag size={48} className="opacity-20" />
                        <p>Cart is empty</p>
                    </div>
                ) : (
                    cart.map((item, idx) => (
                        <div key={`${item.id}-${idx}`} className="flex justify-between items-center text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-5 h-5 flex items-center justify-center bg-slate-100 rounded-full text-xs text-slate-500 font-medium">1</span>
                                <span className="text-slate-700">{item.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-medium text-slate-900">${item.price}</span>
                                <button onClick={() => removeFromCart(idx)} className="text-red-400 hover:text-red-600">
                                    <Minus size={14} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-slate-600 text-sm">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-600 text-sm">
                    <span>Tax (10%)</span>
                    <span>${(cartTotal * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center font-bold text-lg text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total</span>
                    <span>${(cartTotal * 1.1).toFixed(2)}</span>
                </div>
                <button 
                    onClick={placeOrder}
                    disabled={cart.length === 0}
                    className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-slate-900/10"
                >
                    Send to Kitchen
                </button>
            </div>
        </div>

        {/* Recent Orders List - Small view */}
        <div className="h-1/3 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800 text-sm">Active Kitchen Orders</h3>
                <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs font-medium">{orders.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {orders.map(order => (
                    <div 
                        key={order.id} 
                        onClick={() => handleOpenBill(order)}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors flex justify-between items-center ${
                            order.status === 'Paid' 
                                ? 'bg-green-50 border-green-200 opacity-70' 
                                : 'bg-slate-50 border-slate-100 hover:border-amber-500'
                        }`}
                    >
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-slate-700 text-sm">Table {order.tableId}</span>
                                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                    order.status === 'Paid' ? 'bg-green-100 text-green-700 border-green-200' :
                                    order.status === 'Served' ? 'bg-blue-100 text-blue-700 border-blue-200' : 
                                    'bg-yellow-100 text-yellow-700 border-yellow-200'
                                }`}>{order.status}</span>
                            </div>
                            <p className="text-xs text-slate-500">{order.items.length} items • ${order.total.toFixed(2)}</p>
                        </div>
                        <div className="text-slate-400">
                           {order.status === 'Paid' ? <CheckCircle size={16} className="text-green-500" /> : <Receipt size={16} />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* BILLING MODAL (Supports Print) */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
             <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
                 {/* Header (No Print) */}
                 <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50 no-print">
                     <h3 className="font-bold text-slate-900 flex items-center gap-2">
                         <Receipt className="text-amber-500" />
                         Bill Details
                     </h3>
                     <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
                 </div>

                 {/* Printable Content */}
                 <div className="printable-content p-8 flex-1 overflow-y-auto bg-white">
                     <div className="text-center mb-6">
                         <div className="w-10 h-10 bg-slate-900 text-white rounded-lg flex items-center justify-center mx-auto mb-2 font-bold text-lg">L</div>
                         <h2 className="text-xl font-bold text-slate-900">LuxStay Restaurant</h2>
                         <p className="text-sm text-slate-500">123 Luxury Ave, Beverly Hills</p>
                         <p className="text-sm text-slate-500">+1 (555) 123-4567</p>
                     </div>
                     
                     <div className="flex justify-between text-sm text-slate-600 mb-6 pb-6 border-b border-dashed border-slate-300">
                         <div className="space-y-1">
                             <p>Date: {selectedOrder.timestamp.toLocaleDateString()}</p>
                             <p>Time: {selectedOrder.timestamp.toLocaleTimeString()}</p>
                         </div>
                         <div className="space-y-1 text-right">
                             <p>Order #: {selectedOrder.id}</p>
                             <p>Table: {selectedOrder.tableId}</p>
                         </div>
                     </div>

                     <div className="space-y-3 mb-6">
                         {selectedOrder.items.map((item, i) => (
                             <div key={i} className="flex justify-between text-sm">
                                 <span className="text-slate-800">{item.name}</span>
                                 <span className="text-slate-600 font-medium">${item.price.toFixed(2)}</span>
                             </div>
                         ))}
                     </div>

                     <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
                         <div className="flex justify-between text-slate-600">
                             <span>Subtotal</span>
                             <span>${selectedOrder.total.toFixed(2)}</span>
                         </div>
                         <div className="flex justify-between text-slate-600">
                             <span>Tax (10%)</span>
                             <span>${(selectedOrder.total * 0.1).toFixed(2)}</span>
                         </div>
                         <div className="flex justify-between text-slate-900 font-bold text-lg mt-2 pt-2 border-t border-dashed border-slate-300">
                             <span>Total Due</span>
                             <span>${(selectedOrder.total * 1.1).toFixed(2)}</span>
                         </div>
                     </div>

                     {paymentSuccess && (
                         <div className="mt-6 text-center">
                             <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-medium text-sm border border-green-200">
                                 <CheckCircle size={16} />
                                 PAID IN FULL
                             </div>
                         </div>
                     )}
                     
                     {/* Thank You Note */}
                     <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                        <div className="flex justify-center mb-2 text-amber-500">
                            <Smile size={24} />
                        </div>
                        <h4 className="font-serif font-medium text-slate-800 text-lg">Thank You!</h4>
                        <p className="text-sm text-slate-500 mt-1">
                            We hope you enjoyed your dining experience at LuxStay. 
                            Please visit us again soon!
                        </p>
                        <p className="text-xs text-slate-400 mt-4">www.luxstay.com</p>
                     </div>
                 </div>

                 {/* Footer Actions (No Print) */}
                 <div className="p-4 border-t border-slate-100 bg-slate-50 flex flex-col gap-3 no-print">
                     {!paymentSuccess ? (
                         <button 
                             onClick={handleProcessPayment}
                             disabled={isPaymentProcessing}
                             className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                         >
                             {isPaymentProcessing ? (
                                 <span className="animate-pulse">Processing Payment...</span>
                             ) : (
                                 <>
                                     <CreditCard size={18} />
                                     Pay Online ${(selectedOrder.total * 1.1).toFixed(2)}
                                 </>
                             )}
                         </button>
                     ) : (
                        <button 
                            onClick={handlePrint}
                            className="w-full py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <Printer size={18} />
                            Print Receipt
                        </button>
                     )}
                 </div>
             </div>
        </div>
      )}
    </div>
  );
}