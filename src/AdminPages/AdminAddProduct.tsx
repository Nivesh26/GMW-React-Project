import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import AdminLayout from "../AdminLayout/AdminLayout";
import { addProduct } from "../productSlice"; // Redux action

interface Product {
  id: string;
  name: string;
  price: number;
  img: string;
  description: string[];
}

const AdminAddProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState<Product>({
    id: "",
    name: "",
    price: 0,
    img: "",
    description: [],
  });

  const [descInput, setDescInput] = useState(""); // For adding individual points

  // Handle image upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () =>
      setNewProduct((prev) => ({ ...prev, img: reader.result as string }));
    reader.readAsDataURL(file);
  };

  // Add description point
  const handleAddDescription = () => {
    if (descInput.trim() === "") return;
    setNewProduct((prev) => ({
      ...prev,
      description: [...prev.description, descInput.trim()],
    }));
    setDescInput("");
  };

  // Remove description point
  const handleRemoveDescription = (index: number) => {
    setNewProduct((prev) => ({
      ...prev,
      description: prev.description.filter((_, i) => i !== index),
    }));
  };

  // Add new product
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newProduct.id ||
      !newProduct.name ||
      !newProduct.price ||
      !newProduct.img ||
      newProduct.description.length === 0
    ) {
      alert(
        "Please fill all fields, upload an image, and add at least one description point"
      );
      return;
    }

    // Dispatch to Redux
    dispatch(addProduct(newProduct));

    // Reset form
    setNewProduct({ id: "", name: "", price: 0, img: "", description: [] });
    setDescInput("");
    setShowForm(false);

    // Show success message
    alert("Product added successfully!");

    // Navigate to products page
    navigate("/adminproduct");
  };

  return (
    <AdminLayout>
      <div className="max-w-md mx-auto mt-15 mb-15 p-6 border rounded shadow-md bg-white">
        <p className="text-xl font-bold mb-4 text-center text-primary">
          Add New Product
        </p>

        {/* Toggle Form Button */}
        <div className="flex justify-center mb-4">
          <button
            className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-600"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Close Form" : "Add Product"}
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={handleAddProduct} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Product ID"
              value={newProduct.id}
              onChange={(e) =>
                setNewProduct({ ...newProduct, id: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="number"
              placeholder="Price (Rs)"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: Number(e.target.value) })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="border p-2 rounded"
              required
            />
            {newProduct.img && (
              <img
                src={newProduct.img}
                alt="Preview"
                className="h-32 w-32 object-cover mt-2 rounded border mx-auto"
              />
            )}

            {/* Description Input */}
            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Add description point"
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                className="border p-2 rounded flex-1"
              />
              <button
                type="button"
                className="bg-primary text-white px-3 py-1 rounded hover:bg-blue-600"
                onClick={handleAddDescription}
              >
                Add
              </button>
            </div>

            {/* Display description list */}
            {newProduct.description.length > 0 && (
              <ul className="list-disc ml-5 mt-2">
                {newProduct.description.map((desc, idx) => (
                  <li key={idx} className="flex justify-between items-center">
                    <span>{desc}</span>
                    <button
                      type="button"
                      className="text-red-500 ml-2"
                      onClick={() => handleRemoveDescription(idx)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add Product
            </button>
          </form>
        )}

        {/* Back to Products Button */}
        <div className="flex justify-center mt-4">
          <Link to="/adminproduct">
            <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
              Back to Products
            </button>
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAddProduct;
