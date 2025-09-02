import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "./store";

// USER PAGES
import Home from "./Pages/Home";
import Aboutus from "./Pages/Aboutus";
import Contact from "./Pages/Contact";
import Services from "./Pages/Services";
import Products from "./Pages/Products";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Forgetpassword from "./Pages/Forgetpassword";
import Profile from "./Pages/Profile";
import Productdetail from "./Pages/Productdetail";

// ADMIN PAGES
import Adminhome from "./AdminPages/Adminhome";
import Adminproduct from "./AdminPages/Adminproduct";
import Adminuser from "./AdminPages/Adminuser";
import Adminservice from "./AdminPages/Adminservice";
import Admincontact from "./AdminPages/Admincontact";
import Adminprofile from "./AdminPages/Adminprofile";
import AdminAddProduct from "./AdminPages/AdminAddProduct";
import Adminuserdata from "./AdminPages/Adminuserdata";

import PrivateRoute from "./components/PrivateRoute";

const App: React.FC = () => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC USER ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/aboutus" element={<Aboutus />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot_password" element={<Forgetpassword />} />

        <Route path="/productdetail/:id" element={<Productdetail />} />

        {/* PROTECTED USER ROUTES */}
        <Route
          path="/cart"
          element={
            <PrivateRoute role="user">
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute role="user">
              <Profile />
            </PrivateRoute>
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/adminhome"
          element={
            <PrivateRoute role="admin">
              <Adminhome />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminproduct"
          element={
            <PrivateRoute role="admin">
              <Adminproduct />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminuser"
          element={
            <PrivateRoute role="admin">
              <Adminuser />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminservice"
          element={
            <PrivateRoute role="admin">
              <Adminservice />
            </PrivateRoute>
          }
        />
        <Route
          path="/admincontact"
          element={
            <PrivateRoute role="admin">
              <Admincontact />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminprofile"
          element={
            <PrivateRoute role="admin">
              <Adminprofile />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminaddproduct"
          element={
            <PrivateRoute role="admin">
              <AdminAddProduct />
            </PrivateRoute>
          }
        />
        <Route
          path="/adminuserdata"
          element={
            <PrivateRoute role="admin">
              <Adminuserdata />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
