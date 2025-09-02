import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Product interface now includes optional variant
export interface Product {
  id: string;
  name: string;
  price: number;
  img: string;
  variant?: string; // added variant
}

export interface CartItem extends Product {
  qty: number;
}

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ product: Product; qty: number }>) {
      const { product, qty } = action.payload;

      // Check existing item by both id and variant
      const existingItem = state.items.find(
        (item) => item.id === product.id && item.variant === product.variant
      );

      if (existingItem) {
        existingItem.qty += qty; // increase qty if product already in cart
      } else {
        state.items.push({ ...product, qty });
      }
    },

    updateQuantity(
      state,
      action: PayloadAction<{ id: string; qty: number; variant?: string }>
    ) {
      const { id, qty, variant } = action.payload;
      const item = state.items.find(
        (i) => i.id === id && i.variant === variant
      );
      if (item && qty > 0) {
        item.qty = qty;
      }
    },

    removeFromCart(
      state,
      action: PayloadAction<{ id: string; variant?: string }>
    ) {
      const { id, variant } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.id === id && item.variant === variant)
      );
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
