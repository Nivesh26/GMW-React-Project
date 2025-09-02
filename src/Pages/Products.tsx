import React, { useEffect, useState } from "react";
import Layout from "../Layout/Layout";
import Productcard from "../Components/Productcard";
import axios from "axios";
import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

interface Product {
  id: number | string;
  name: string;
  price: number;
  description: string[];
  img?: string; // Base64 string or URL
}

const API_URL = "http://localhost:5000/products";

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get<Product[]>(API_URL);
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Layout>
      <div className="px-4 md:px-[80px] py-12">
        <div className="relative flex flex-col md:flex-row items-center justify-center mt-[44px] mb-[70px]">
          <div className="text-center md:text-left">
            <h2 className="font-sec text-primary text-[48px] mb-[25px] font-bold">
              PRODUCTS
            </h2>
            <p className="text-primary">
              All Products are 100% genuine and authentic.
            </p>
          </div>

          {/* Shopping Bag Icon */}
          <div className="mt-7 md:mt-0 md:absolute md:right-8 md:top-0">
            <Link to="/cart">
              <ShoppingBag className="cursor-pointer w-6 h-6" />
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap mt-[28px] mb-[60px] gap-[70px] justify-center">
          {products.length === 0 ? (
            <p className="text-center text-gray-500">No products available.</p>
          ) : (
            products.map((product) => (
              <Productcard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                img={product.img ? product.img : "/images/placeholder.png"}
              />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Products;
