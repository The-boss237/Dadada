// src/components/Layout.jsx
import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="w-screen h-screen overflow-hidden">
      {/* Sidebar fixe */}
      <Sidebar />

      {/* Contenu principal */}
      <div
        className="h-screen overflow-y-auto bg-gray-50"
        style={{
          marginLeft: "220px",           // décale le contenu à droite
          width: "calc(100% - 220px)",   // occupe toute la largeur restante
          padding: "1rem",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Layout;
