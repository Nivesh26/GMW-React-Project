import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import productReducer from "./productSlice";
import userReducer from "./userSlice";
import authReducer from "./authSlice"; // ⬅️ add this

// Load persisted users from localStorage
const persistedUsers = localStorage.getItem("users")
  ? JSON.parse(localStorage.getItem("users")!)
  : [];

// Load persisted auth state (session)
const persistedAuth = {
  isAuthenticated: localStorage.getItem("isAuthenticated") === "true",
  user: JSON.parse(localStorage.getItem("user") || "null"),
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    users: userReducer,
    auth: authReducer, // ⬅️ add reducer
  },
  preloadedState: {
    users: {
      users: persistedUsers,
    },
    auth: persistedAuth, // ⬅️ load auth from localStorage
  },
});

// Subscribe to store changes (persist users + auth)
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("users", JSON.stringify(state.users.users));
  localStorage.setItem("isAuthenticated", String(state.auth.isAuthenticated));
  localStorage.setItem("user", JSON.stringify(state.auth.user));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
