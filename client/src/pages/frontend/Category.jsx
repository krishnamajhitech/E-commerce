import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Frontend from "../../layout/Frontend";
import { CartContext } from "./CartContext";

import { API_URL, IMG_URL } from "../../config";

function Category() {
  const { cid } = useParams();
  const [product, setProduct] = useState([]);
  const { dispatch } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`${API_URL}/products/category/${cid}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [cid]);

  return (
    <Frontend>
      <section className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-10">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-10 text-center">
            Latest Products
          </h2>

          {product.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {product.map((a) => (
                <Link to={`/products/${a._id}`} key={a._id} className="block group">
                  <div
                    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 h-full flex flex-col"
                  >
                    {/* Image */}
                    <div className="overflow-hidden rounded-t-2xl relative">
                      <img
                        src={`${IMG_URL}${a.image}`}
                        alt={a.title}
                        className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
                      />
                      <div className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg className="w-5 h-5 text-gray-500 hover:text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-3 flex flex-col flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
                        {a.title}
                      </h3>

                      <p className="text-xl font-bold text-amber-600">
                        NRs {a.price}
                      </p>

                      <div className="mt-auto pt-2">
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            dispatch({ type: "addtocart", payload: a });
                            alert("Added to cart!");
                          }}
                          className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-xl font-medium transition duration-300 opacity-90 group-hover:opacity-100">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center text-lg py-24">
              No products available right now.
            </p>
          )}
        </div>
      </section>
    </Frontend>
  );
}

export default Category;
