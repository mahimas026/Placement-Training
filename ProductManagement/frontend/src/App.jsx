import React from "react";
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Users from "./pages/Users";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">

                <Sidebar />

                <main className="main-content">

                    <Navbar />

                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/users" element={<Users />} />
                    </Routes>

                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;