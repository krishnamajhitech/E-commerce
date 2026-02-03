import React from 'react';
import { FaLaptop, FaShirt, FaCouch, FaMobileScreen, FaShoePrints, FaBasketShopping, FaHeadphones } from "react-icons/fa6";

const categories = [
    { id: 1, name: "Electronics", icon: <FaLaptop />, color: "bg-blue-100 text-blue-600" },
    { id: 2, name: "Fashion", icon: <FaShirt />, color: "bg-purple-100 text-purple-600" },
    { id: 3, name: "Home & Living", icon: <FaCouch />, color: "bg-orange-100 text-orange-600" },
    { id: 4, name: "Mobiles", icon: <FaMobileScreen />, color: "bg-green-100 text-green-600" },
    { id: 5, name: "Footwear", icon: <FaShoePrints />, color: "bg-red-100 text-red-600" },
    { id: 6, name: "Groceries", icon: <FaBasketShopping />, color: "bg-yellow-100 text-yellow-600" },
    { id: 7, name: "Accessories", icon: <FaHeadphones />, color: "bg-indigo-100 text-indigo-600" },
];

function CategorySection() {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Shop by Category</h2>
                <div className="flex flex-wrap justify-center gap-6 lg:gap-10">
                    {categories.map((cat) => (
                        <div key={cat.id} className="group flex flex-col items-center gap-3 cursor-pointer">
                            <div className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center text-2xl lg:text-3xl ${cat.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                {cat.icon}
                            </div>
                            <span className="text-sm font-medium text-gray-700 group-hover:text-green-600 transition">{cat.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CategorySection;
