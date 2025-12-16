import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", // full viewport height
      }}
    >
      <header
        style={{
          backgroundColor: "#333",
          color: "#fff",
          padding: "15px 20px",
          textAlign: "center",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <Header />
      </header>

      <main
        style={{
          flex: 1, // take remaining space
          padding: "20px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Outlet />
      </main>

      <footer
        style={{
          backgroundColor: "#333",
          color: "#fff",
          padding: "15px 20px",
          textAlign: "center",
        }}
      >
        <Footer />
      </footer>
    </div>
  );
};

export default AppLayout;
