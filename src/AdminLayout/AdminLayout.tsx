import React from "react";
import AdminNavbar from "../AdminComponents/AdminNavbar";
import AdminFooter from "../AdminComponents/AdminFooter";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div className="min-h-screen flex flex-col">
        <AdminNavbar />
        {children}
        <AdminFooter />
      </div>
    </div>
  );
};

export default AdminLayout;
