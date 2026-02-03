import React from 'react';
import { FaFire } from "react-icons/fa6";

const deals = [
    { id: 1, title: "Wireless Headphones", price: "Nrs 1,200", oldPrice: "Nrs 2,500", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60", discount: "52% OFF" },
    { id: 2, title: "Smart Watch Series 7", price: "Nrs 3,500", oldPrice: "Nrs 5,000", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60", discount: "30% OFF" },
    { id: 3, title: "Running Shoes", price: "Nrs 2,100", oldPrice: "Nrs 3,000", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60", discount: "30% OFF" },
    { id: 4, title: "Gaming Mouse", price: "Nrs 999", oldPrice: "Nrs 1,500", img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop&q=60", discount: "33% OFF" },
];

function DealsSection() {
    return (
        <section id="deals" className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <FaFire className="text-orange-500 animate-pulse" />
                            <span className="text-orange-500 font-bold text-sm tracking-wide uppercase">Don't Miss Out</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-800">Today's Best Deals</h2>
                    </div>
                    <a href="#" className="hidden sm:inline-block text-green-600 font-semibold hover:text-green-700">View All Deals →</a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {deals.map(deal => (
                        <div key={deal.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 border border-gray-100 overflow-hidden group">
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                                    {deal.discount}
                                </div>
                                <img src={deal.img} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-gray-800 mb-2 truncate">{deal.title}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-green-600">{deal.price}</span>
                                    <span className="text-sm text-gray-400 line-through">{deal.oldPrice}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default DealsSection;
