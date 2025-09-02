import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../Layout/Layout";
import axios from "axios";
import productImages from "../image";
import { ShoppingBag } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../cartSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Product {
  id: number | string;
  name: string;
  price: number;
  description: string[];
  img?: string;
  variants?: string[]; // Add variants field
}

const API_URL = "http://localhost:5000/products";

const Productdetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get<Product[]>(API_URL);
        const prod = res.data.find((p) => p.id.toString() === id);
        setProduct(prod || null);

        // Set default variant if available
        if (prod?.variants && prod.variants.length > 0) {
          setSelectedVariant(prod.variants[0]);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <Layout>
        <div className="p-12 text-center text-red-600 text-xl">
          Product not found!
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          img: product.img,
          variant: selectedVariant, // Include variant in cart
        },
        qty: quantity,
      })
    );

    toast.success(`${product.name} (${selectedVariant}) added to cart!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  return (
    <Layout>
      <ToastContainer />
      <div className="flex justify-end mr-[80px] mt-[60px]">
        <Link to="/cart">
          <ShoppingBag className="cursor-pointer" />
        </Link>
      </div>
      <div className="px-[80px] py-12 mt-[30px] mb-[60px]">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Image */}
          <div className="flex-1 flex items-center justify-center">
            <img
              src={
                product.img?.startsWith("data:")
                  ? product.img
                  : productImages[product.img || ""] ||
                    "/images/placeholder.png"
              }
              alt={product.name}
              className="w-[400px] rounded-xl shadow-lg"
            />
          </div>

          {/* Details */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-red-600 mb-6">
              Rs {product.price}
            </p>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-6">
                <span className="font-medium mr-3">Size:</span>
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2 mr-2 border rounded-lg ${
                      selectedVariant === variant
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-800"
                    } hover:bg-red-500 hover:text-white transition`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                >
                  -
                </button>
                <span className="px-4">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-6 mb-6">
              <button
                onClick={handleAddToCart}
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition cursor-pointer"
              >
                Add to Cart
              </button>

              <button className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition">
                Buy Now
              </button>
            </div>

            {/* About Item */}
            <div>
              <h2 className="text-lg font-semibold mb-3">About Item</h2>
              <ul className="list-disc ml-6 space-y-1 text-gray-600">
                {product.description.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Productdetail;
