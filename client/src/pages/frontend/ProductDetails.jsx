import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Frontend from "../../layout/Frontend";
import { API_URL, IMG_URL } from "../../config";
import { CartContext } from "./CartContext";
import { FaShoppingCart, FaBolt, FaStar, FaTag, FaMapMarkerAlt, FaCheckCircle, FaInfoCircle } from "react-icons/fa";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);
    const { dispatch } = useContext(CartContext);
    const navigate = useNavigate();

    const addToCart = () => {
        dispatch({ type: "addtocart", payload: product });
        alert("Added to cart!");
    };

    const buyNow = () => {
        dispatch({ type: "addtocart", payload: product });
        navigate("/checkout");
    };

    useEffect(() => {
        window.scrollTo(0, 0); // Scroll to top on load
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`${API_URL}/products/${id}`);
                setProduct(res.data);
                // Assuming backend might send a single image, we'll mock a gallery for now if needed, 
                // or just use the single image as selected
                setLoading(false);
            } catch (err) {
                console.error("Error fetching product:", err);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <Frontend>
                <div className="flex justify-center items-center h-screen">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-amber-500"></div>
                </div>
            </Frontend>
        );
    }

    if (!product) {
        return (
            <Frontend>
                <div className="text-center py-20 text-gray-500">Product not found.</div>
            </Frontend>
        );
    }

    // Calculate discount for display (Mocking original price as 20% more for demo)
    const originalPrice = Math.round(product.price * 1.25);
    const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

    // Mock data for UI matching
    const offers = [
        "Bank Offer Flat NPR 500 off on Nabil Bank Credit Card Transactions, on orders of NPR 10,000 and abov",
        "Bank Offer Up to NPR 3,000 off on Global IME Bank Credit Card EMI on 6-month tenure transactions",
        "Wallet Offer Flat NPR 400 cashback on eSewa payments, on minimum purchase of NPR 5,000",
        "Special Price Get extra NPR 10,000 off (limited-time deal)"
    ];

    return (
        <Frontend>
            <div className="bg-white min-h-screen font-sans text-gray-800">
                <div className="container mx-auto px-4 py-6">

                    {/* Breadcrumbs (Mock) */}
                    <div className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                        <span>Home</span> <span>&gt;</span> <span>Mobiles & Accessories</span> <span>&gt;</span> <span>Mobiles</span> <span>&gt;</span> <span className="text-gray-400">{product.title}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white">

                        {/* Left Column: Images (5 columns wide) */}
                        <div className="md:col-span-5 flex flex-col sm:flex-row gap-4 sticky top-4 h-fit">
                            {/* Thumbnails */}
                            <div className="hidden sm:flex flex-col gap-2 order-2 sm:order-1 w-16">
                                {[1, 2, 3, 4, 5].map((item, index) => (
                                    <div key={index}
                                        className={`border p-1 rounded cursor-pointer hover:border-blue-600 ${index === 0 ? 'border-blue-600' : 'border-gray-200'}`}
                                        onMouseEnter={() => { }} // Could handle hover
                                    >
                                        <img
                                            src={product.image ? `${IMG_URL}${product.image}` : "https://via.placeholder.com/150"}
                                            alt="Thumbnail"
                                            className="w-full h-16 object-contain"
                                        />
                                    </div>
                                ))}
                                <div className="text-center mt-2 cursor-pointer">
                                    <svg className="w-6 h-6 mx-auto text-gray-400 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
                                </div>
                            </div>

                            {/* Main Image & Buttons */}
                            <div className="flex-1 order-1 sm:order-2">
                                <div className="border border-gray-100 p-4 relative flex justify-center items-center h-[450px]">
                                    <div className="absolute top-4 right-4 text-gray-300 cursor-pointer">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                                    </div>
                                    <img
                                        src={product.image ? `${IMG_URL}${product.image}` : "https://via.placeholder.com/400"}
                                        alt={product.title}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>

                                {/* Action Buttons */}
                                <div className="grid grid-cols-2 gap-3 mt-4">
                                    <button onClick={addToCart} className="bg-[#ff9f00] hover:bg-[#ff9000] text-white py-4 font-bold text-lg rounded-sm shadow-sm flex items-center justify-center gap-2 uppercase">
                                        <FaShoppingCart /> Add to Cart
                                    </button>
                                    <button onClick={buyNow} className="bg-[#fb641b] hover:bg-[#f45d16] text-white py-4 font-bold text-lg rounded-sm shadow-sm flex items-center justify-center gap-2 uppercase">
                                        <FaBolt /> Buy Now
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Details (7 columns wide) */}
                        <div className="md:col-span-7 pl-0 md:pl-4">

                            {/* Title & Share */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-xl font-medium text-gray-800 mb-1">{product.title}</h1>
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="bg-green-600 text-white text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                                            4.5 <FaStar className="text-[10px]" />
                                        </span>
                                        <span className="text-gray-500 font-medium text-sm">6,703 Ratings & 447 Reviews</span>
                                        <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="Assured" className="h-5" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm font-medium text-gray-500">
                                    <label className="flex items-center gap-1 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4" /> Compare
                                    </label>
                                    <button className="flex items-center gap-1">
                                        Share
                                    </button>
                                </div>
                            </div>

                            {/* Price Area */}
                            <div className="mb-4">
                                <div className="text-green-600 font-bold text-sm mb-1">Extra ₹10000 off</div>
                                <div className="flex items-baseline gap-3">
                                    <span className="text-3xl font-medium text-gray-900">₹{product.price.toLocaleString()}</span>
                                    <span className="text-gray-500 line-through text-base">₹{originalPrice.toLocaleString()}</span>
                                    <span className="text-green-600 font-bold text-base">{discount}% off</span>
                                </div>
                                <div className="text-xs text-gray-900 mt-1">+ ₹116 Protect Promise Fee <a href="#" className="text-blue-600 font-medium">Learn more</a></div>
                            </div>

                            {/* Offers */}
                            <div className="mb-6">
                                <div className="text-gray-900 font-medium text-sm mb-2">Available offers</div>
                                <ul className="space-y-2">
                                    {offers.map((offer, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-800">
                                            <FaTag className="text-green-600 mt-1 shrink-0" />
                                            <span>{offer} <a href="#" className="text-blue-600 font-medium ml-1">T&C</a></span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-2 text-blue-600 font-medium text-sm cursor-pointer">View 8 more offers</div>
                            </div>

                            {/* Exchange / Buy Options */}
                            <div className="border border-gray-200 rounded p-0 mb-6 w-full max-w-md">
                                <div className="flex items-center p-4 border-b border-gray-100 bg-blue-50/50">
                                    <input type="radio" name="purchase_type" defaultChecked className="w-4 h-4 text-blue-600" />
                                    <div className="ml-3 flex-1">
                                        <div className="font-medium text-gray-900">Buy without Exchange</div>
                                    </div>
                                    <div className="font-medium text-gray-900">₹{product.price.toLocaleString()}</div>
                                </div>
                                <div className="flex items-start p-4">
                                    <input type="radio" name="purchase_type" className="w-4 h-4 text-blue-600 mt-1" />
                                    <div className="ml-3 flex-1">
                                        <div className="font-medium text-gray-900">Buy with Exchange</div>
                                        <div className="text-xs text-gray-500 mt-0.5">up to ₹33,100 off</div>
                                        <div className="text-xs text-red-500 font-medium mt-1">Enter pincode to check if exchange is available</div>
                                    </div>
                                </div>
                            </div>

                            {/* Warranty */}
                            <div className="flex gap-4 mb-6">
                                <div className="w-24 shrink-0">
                                    <img src="https://via.placeholder.com/60x30?text=Brand" alt="Warranty" className="h-8" />
                                </div>
                                <div className="text-sm text-gray-600 flex items-center gap-2">
                                    1 Year Domestic Warranty <a href="#" className="text-blue-600 font-medium">Know More</a>
                                </div>
                            </div>

                            {/* Colors */}
                            <div className="flex gap-16 mb-6">
                                <div className="text-sm text-gray-500 font-medium w-16 text-right">Color</div>
                                <div className="flex gap-2">
                                    {[1, 2, 3].map((item, idx) => (
                                        <div key={idx} className={`w-14 h-14 border-2 rounded p-0.5 cursor-pointer ${idx === 2 ? 'border-blue-600' : 'border-transparent'}`}>
                                            <img src={product.image ? `${IMG_URL}${product.image}` : "https://via.placeholder.com/50"} className="w-full h-full object-cover rounded-sm" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Delivery */}
                            <div className="flex gap-16 mb-6">
                                <div className="text-sm text-gray-500 font-medium w-16 text-right pt-2">Delivery</div>
                                <div>
                                    <div className="flex items-center border-b-2 border-blue-500 pb-1 w-64 mb-1 relative">
                                        <FaMapMarkerAlt className="text-gray-400 mr-2" />
                                        <input type="text" placeholder="Enter Delivery Pincode" className="flex-1 outline-none text-sm text-gray-700 font-medium" />
                                        <span className="text-blue-600 font-medium text-sm cursor-pointer absolute right-0">Check</span>

                                        {/* Tooltip for functionality hint */}
                                        <div className="absolute -right-32 top-0 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition">Enter pincode</div>
                                    </div>
                                    <div className="text-sm font-bold text-gray-800">Delivery by 6 Feb, Friday</div>
                                    <div className="text-xs text-gray-500">if ordered before 5:26 PM</div>
                                    <div className="text-blue-600 text-sm font-medium mt-1 cursor-pointer">View Details</div>
                                </div>
                            </div>

                            {/* Highlights */}
                            <div className="flex gap-16 mb-6">
                                <div className="text-sm text-gray-500 font-medium w-16 text-right">Highlights</div>
                                <ul className="list-disc pl-4 text-sm text-gray-800 space-y-1">
                                    <li>8 GB RAM | 256 GB ROM</li>
                                    <li>16.0 cm (6.3 inch) Full HD+ Display</li>
                                    <li>50MP + 48MP | 10.5MP Front Camera</li>
                                    <li>4600 mAh Battery</li>
                                    <li>Google Tensor G2 Processor</li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </Frontend>
    );
}

export default ProductDetails;
