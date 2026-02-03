import React from 'react';

function BannerSection() {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Banner 1 */}
                    <div className="relative h-64 rounded-2xl overflow-hidden group">
                        <img
                            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=60"
                            alt="Shoes Promo"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                            <span className="text-white/80 text-sm font-medium mb-1">New Season</span>
                            <h3 className="text-white text-2xl font-bold mb-2">Sneakers Collection</h3>
                            <a href="#" className="inline-block text-white font-semibold underline decoration-orange-500 hover:text-orange-400 transition">Shop Now</a>
                        </div>
                    </div>

                    {/* Banner 2 */}
                    <div className="relative h-64 rounded-2xl overflow-hidden group md:col-span-2">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=60"
                            alt="Fashion Promo"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-300 flex flex-col justify-center pl-8 lg:pl-16">
                            <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-3">Limited Offer</span>
                            <h3 className="text-white text-3xl lg:text-4xl font-bold mb-4">Fashion <br /> Sale 50% Off</h3>
                            <a href="#" className="bg-white text-gray-900 px-6 py-2 rounded-lg font-bold w-fit hover:bg-gray-100 transition">Explore More</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default BannerSection;
