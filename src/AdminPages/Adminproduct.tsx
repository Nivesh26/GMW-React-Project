import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../AdminLayout/AdminLayout";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "http://localhost:5000/products";

interface Product {
  id: string | number;
  name: string;
  price: number;
  description: string[];
  img: string;
  variants?: string[];
}

const Adminproduct: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProductId, setEditingProductId] = useState<
    string | number | null
  >(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    img: "",
    variants: "",
  });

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () =>
      setFormData({ ...formData, img: reader.result as string });
    reader.readAsDataURL(file);
  };

  const handleAdd = async () => {
    if (!formData.name || !formData.price || !formData.description) return;
    try {
      const newProduct = {
        ...formData,
        price: Number(formData.price),
        description: formData.description.split("\n"),
        variants: formData.variants
          ? formData.variants.split(",").map((v) => v.trim())
          : [],
      };
      await axios.post(API_URL, newProduct);
      setFormData({
        name: "",
        price: "",
        description: "",
        img: "",
        variants: "",
      });
      setShowForm(false);
      fetchProducts();
      toast.success("Product added successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      toast.error("Failed to add product!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProductId(product.id);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description.join("\n"),
      img: product.img,
      variants: product.variants ? product.variants.join(", ") : "",
    });
    setShowForm(true);
  };

  const handleUpdate = async () => {
    if (!editingProductId) return;
    try {
      const updatedProduct = {
        ...formData,
        price: Number(formData.price),
        description: formData.description.split("\n"),
        variants: formData.variants
          ? formData.variants.split(",").map((v) => v.trim())
          : [],
      };
      await axios.put(`${API_URL}/${editingProductId}`, updatedProduct);
      setEditingProductId(null);
      setFormData({
        name: "",
        price: "",
        description: "",
        img: "",
        variants: "",
      });
      setShowForm(false);
      fetchProducts();
      toast.success("Product updated successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      toast.error("Failed to update product!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleDelete = async (id: string | number) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
      toast.success("Product deleted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      toast.error("Failed to delete product!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <AdminLayout>
      <ToastContainer />
      <div className="px-4 sm:px-6 md:px-[80px] py-8 md:py-12">
        <div className="text-center mb-12">
          <h2 className="font-sec text-primary text-3xl sm:text-4xl md:text-[48px] mb-4 md:mb-6 font-bold">
            PRODUCTS
          </h2>
          <p className="text-primary text-sm sm:text-base md:text-lg">
            All Products are 100% genuine and authentic.
          </p>
        </div>

        {/* Products Table */}
        <div className="overflow-x-auto border rounded shadow mb-8">
          <table className="min-w-full bg-white text-sm sm:text-base">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="py-2 px-3 sm:px-6 border-b">Image</th>
                <th className="py-2 px-3 sm:px-6 border-b">Name</th>
                <th className="py-2 px-3 sm:px-6 border-b">Price</th>
                <th className="py-2 px-3 sm:px-6 border-b">Description</th>
                <th className="py-2 px-3 sm:px-6 border-b">Variants</th>
                <th className="py-2 px-3 sm:px-6 border-b w-[140px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="py-2 px-3 sm:px-6 border-b">
                    <img
                      src={product.img || "/images/placeholder.png"}
                      alt={product.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded"
                    />
                  </td>
                  <td className="py-2 px-3 sm:px-6 border-b">{product.name}</td>
                  <td className="py-2 px-3 sm:px-6 border-b">
                    RS. {product.price}.00
                  </td>
                  <td className="py-2 px-3 sm:px-6 border-b">
                    <ul className="list-disc ml-4">
                      {product.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-2 px-3 sm:px-6 border-b">
                    {product.variants?.length
                      ? product.variants.join(", ")
                      : "-"}
                  </td>
                  <td className="py-2 px-3 sm:px-6 border-b">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="bg-green-500 text-white px-3 py-1.5 rounded hover:bg-green-600 text-sm w-20 text-center"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="bg-red-500 text-white px-3 py-1.5 rounded hover:bg-red-600 text-sm w-20 text-center"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile Card View */}
          <div className="md:hidden mt-4 flex flex-col gap-4">
            {products.map((product) => (
              <div
                key={`mobile-${product.id}`}
                className="border rounded-lg p-4 shadow-sm flex flex-col gap-2"
              >
                <img
                  src={product.img || "/images/placeholder.png"}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded"
                />
                <p>
                  <span className="font-semibold">Name:</span> {product.name}
                </p>
                <p>
                  <span className="font-semibold">Price:</span> RS.{" "}
                  {product.price}.00
                </p>
                <p>
                  <span className="font-semibold">Description:</span>
                  {product.description.map((d, i) => (
                    <span key={i}>
                      {" "}
                      {d}
                      {i < product.description.length - 1 ? "," : ""}
                    </span>
                  ))}
                </p>
                <p>
                  <span className="font-semibold">Variants:</span>{" "}
                  {product.variants?.join(", ") || "-"}
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="bg-green-500 text-white px-3 py-1.5 rounded text-sm w-20 text-center"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-500 text-white px-3 py-1.5 rounded text-sm w-20 text-center"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Product Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingProductId(null);
              setFormData({
                name: "",
                price: "",
                description: "",
                img: "",
                variants: "",
              });
            }}
            className="bg-red-500 text-white px-5 py-2.5 rounded-[30px] hover:bg-red-600 transition-colors"
          >
            {showForm ? "Close Form" : "Add Product"}
          </button>
        </div>

        {/* Add/Edit Form */}
        {/* Add/Edit Form */}
        {showForm && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              className="border border-gray-300 rounded p-3 w-full h-12"
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="border border-gray-300 rounded p-3 w-full h-12"
            />
            <textarea
              name="description"
              placeholder="Description (one per line)"
              value={formData.description}
              onChange={handleChange}
              className="border border-gray-300 rounded p-3 w-full h-12 resize-none"
            />
            <input
              type="text"
              name="variants"
              placeholder="Variants (S,M,L,XL)"
              value={formData.variants}
              onChange={handleChange}
              className="border border-gray-300 rounded p-3 w-full h-12"
            />
            <div className="flex flex-col">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="border border-gray-300 rounded p-3 w-full h-12"
              />
              {formData.img && (
                <img
                  src={formData.img}
                  alt="Preview"
                  className="mt-2 w-20 h-20 sm:w-24 sm:h-24 object-cover rounded self-center"
                />
              )}
            </div>
            <button
              onClick={editingProductId ? handleUpdate : handleAdd}
              className={`${
                editingProductId
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-green-500 hover:bg-green-600"
              } text-white rounded px-4 py-2 sm:py-3 w-full h-12`}
            >
              {editingProductId ? "Update" : "Add"}
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Adminproduct;
