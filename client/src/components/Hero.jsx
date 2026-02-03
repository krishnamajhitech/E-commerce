import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <section className="bg-gray-50 py-12 lg:py-20">
            <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12">
                {/* Left Content */}
                <div className="flex-1 text-center lg:text-left space-y-6">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-2">
                        New Arrival 2026
                    </span>
                    <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Discover Your Next <br />
                        <span className="text-green-600">Favorite Item</span>
                    </h1>
                    <p className="text-gray-600 text-lg lg:max-w-lg mx-auto lg:mx-0">
                        Shop the latest trends in electronics, fashion, and home decor.
                        Enjoy free shipping on orders over $50.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link to="/products/category/all" className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold shadow-lg shadow-green-200 hover:bg-green-700 hover:shadow-green-300 transition transform hover:-translate-y-1">
                            Shop Now
                        </Link>
                        <Link to="#deals" className="px-8 py-3 bg-white text-gray-800 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-300 transition">
                            View Deals
                        </Link>
                    </div>
                </div>

                {/* Right Image */}
                <div className="flex-1 relative">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-orange-100 rounded-full filter blur-3xl opacity-50 -z-10 animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-green-100 rounded-full filter blur-3xl opacity-50 -z-10 animate-pulse delay-700"></div>
                    <img
                        src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Shopping Hero"
                        className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition duration-500"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;
