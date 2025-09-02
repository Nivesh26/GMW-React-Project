import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store.js"; // make sure this points to your Redux store
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import App from "./App.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
w