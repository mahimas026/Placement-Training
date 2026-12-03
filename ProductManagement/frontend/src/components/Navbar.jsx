import React from "react";

import {
    MdSearch,
    MdNotifications
} from "react-icons/md";

import { useLocation } from "react-router-dom";

function Navbar() {

    const location = useLocation();

    const titles = {
        "/": "Dashboard",
        "/products": "Products",
        "/users": "Users"
    };

    return (
        <header className="navbar">

            <div className="navbar-title">
                <h2>{titles[location.pathname] || "Dashboard"}</h2>
                <p>Manage your business efficiently</p>
            </div>

            <div className="nav-actions">

                <div className="search-box">
                    <MdSearch />
                    <input
                        type="text"
                        placeholder="Search anything..."
                    />
                </div>

                <button className="notification">
                    <MdNotifications />
                </button>

                <div className="nav-avatar">M</div>

            </div>

        </header>
    );
}

export default Navbar;