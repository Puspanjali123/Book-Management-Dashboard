import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="shadow rounded-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="font-bold text-xl ">
            Book Dashboard
          </Link>
          <div>
            <Link to="/" className="px-3 font-semibold">
              Home
            </Link>
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </main>
      <ToastContainer position="top-right" />
    </div>
  );
}

export default App;
