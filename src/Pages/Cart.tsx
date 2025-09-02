import React from "react";
import Layout from "../Layout/Layout";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { removeFromCart, clearCart, updateQuantity } from "../cartSlice";
import productImages from "../image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleRemove = (id: string | number, variant?: string) => {
    dispatch(removeFromCart({ id, variant }));
    toast.success("Item removed from cart!", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  const handleClearCart = () => {
    if (cart.length === 0) return;
    if (!window.confirm("Are you sure you want to clear the cart?")) return;

    dispatch(clearCart());
    toast.success("Cart cleared successfully!", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  const handleContinueCart = () => {
    if (cart.length === 0) return;

    dispatch(clearCart());
    toast.success("Checkout successful! Redirecting to homepage...", {
      position: "top-right",
      autoClose: 2000,
    });

    setTimeout(() => {
      navigate("/"); // redirect to homepage
    }, 2000);
  };

  return (
    <Layout>
      <ToastContainer />
      <section className="mb-[60px]">
        <h2 className="text-4xl mt-[60px] mb-[60px] text-center font-sec text-primary">
          Cart List
        </h2>

        <div className="w-full max-w-5xl mx-auto">
          {cart.length === 0 ? (
            <p className="text-center py-8 text-gray-500">No items in cart.</p>
          ) : (
            <div className="flex flex-col gap-6">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.variant}`}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border p-4 rounded-lg shadow-md"
                >
                  {/* Product Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={
                        item.img.startsWith("data:")
                          ? item.img
                          : productImages[item.img] || "/images/placeholder.png"
                      }
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-gray-500 text-sm">
                        Variant: {item.variant || "-"}
                      </p>
                      <p className="text-gray-700 font-medium">
                        RS. {item.price}.00
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2 sm:mt-0">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            variant: item.variant,
                            qty: item.qty - 1,
                          })
                        )
                      }
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      disabled={item.qty <= 1}
                    >
                      -
                    </button>
                    <span className="px-4">{item.qty}</span>
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            variant: item.variant,
                            qty: item.qty + 1,
                          })
                        )
                      }
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>

                  {/* Total & Remove */}
                  <div className="flex flex-col items-end gap-2 mt-2 sm:mt-0">
                    <p className="font-semibold">
                      Total: RS. {item.price * item.qty}.00
                    </p>
                    <button
                      onClick={() => handleRemove(item.id, item.variant)}
                      className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {/* Clear Cart & Total */}
              <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-4">
                <button
                  onClick={handleClearCart}
                  className="px-8 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Clear Cart
                </button>
                <p className="font-semibold text-lg">
                  Grand Total: RS. {totalPrice}.00
                </p>
              </div>

              {/* Continue Button */}
              <div className="flex justify-end mt-4">
                <button
                  onClick={handleContinueCart}
                  className="px-8 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Continue Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Cart;
