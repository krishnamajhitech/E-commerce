import React, { useContext, useEffect, useState } from "react";
import Frontend from "../../layout/Frontend";
import axios from "axios";
import { CartContext } from "./CartContext";
import { API_URL, IMG_URL } from "../../config";
import { FaStar, FaCartPlus, FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

// Import new products
import Hero from "../../components/Hero";
import BannerSection from "../../components/BannerSection";

function Home() {
  const { state, dispatch } = useContext(CartContext);
  const [product, setProduct] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get(`${API_URL}/products`),
          axios.get(`${API_URL}/categories`)
        ]);
        setProduct(prodRes.data);
        setCategories(catRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <Frontend>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Promotional Banners */}
      <BannerSection />

      {/* 3. Products Grouped by Category */}
      <div className="bg-gray-50/50 pb-12 space-y-12">
        {loading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          categories.map((cat) => {
            // Filter products for this category
            // Handling both populated object or just ID string
            const catProducts = product.filter(p => {
              const pCatId = typeof p.category === 'object' ? p.category?._id : p.category;
              return pCatId === cat._id;
            });

            // Don't show empty categories
            if (catProducts.length === 0) return null;

            return (
              <section key={cat._id} className="pt-12" id={`category-${cat._id}`}>
                <div className="container mx-auto px-4">
                  {/* Category Header */}
                  <div className="flex justify-between items-end mb-6 border-b border-gray-200 pb-2">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                        {cat.name}
                      </h2>
                    </div>
                    <Link
                      to={`/products/category/${cat._id}`}
                      className="group flex items-center gap-1 text-green-600 font-semibold text-sm hover:text-green-700 transition"
                    >
                      View All <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  {/* Product Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                    {catProducts.slice(0, 4).map((a) => ( // Show distinct 4 items per category on home
                      <div
                        key={a._id}
                        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
                      >
                        {/* Card is clickable to go to category as per user request (or product? implies category) */}
                        {/* Implementing standard behavior: Image/Title -> Product (or Category if desired), but "Add" -> Cart */}
                        <div className="relative w-full h-64 overflow-hidden bg-gray-100">
                          <Link to={`/products/category/${cat._id}`}>
                            <img
                              src={`${IMG_URL}${a.image}` || "https://via.placeholder.com/300"}
                              alt={a.title}
                              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                          </Link>
                          <button
                            onClick={() => dispatch({ type: "addtocart", payload: a })}
                            className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg text-gray-800 hover:text-green-600 hover:bg-green-50 transition transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
                            title="Add to Cart"
                          >
                            <FaCartPlus size={20} />
                          </button>
                        </div>

                        <div className="p-5 flex flex-col justify-between flex-1">
                          <Link to={`/products/category/${cat._id}`}>
                            <div className="flex items-center gap-1 mb-2 text-yellow-400 text-sm">
                              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-300" />
                              <span className="text-gray-400 text-xs ml-1">(4.5)</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 truncate mb-1 hover:text-green-600 transition" title={a.title}>
                              {a.title}
                            </h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-3">
                              {a.description || "No description available"}
                            </p>
                          </Link>

                          <div className="flex items-center justify-between mt-auto pt-4 border-t border-dashed border-gray-200">
                            <div className="flex flex-col">
                              <span className="text-xs text-gray-400">Price</span>
                              <span className="text-xl font-bold text-green-600">Nrs {a.price}</span>
                            </div>
                            <button
                              onClick={() => dispatch({ type: "addtocart", payload: a })}
                              className="lg:hidden bg-green-100 text-green-700 p-2 rounded-lg text-sm font-semibold"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })
        )}
      </div>
    </Frontend>
  );
}

export default Home;
