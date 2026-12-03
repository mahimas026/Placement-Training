import React from "react";
import { NavLink } from "react-router-dom";

import {
    MdDashboard,
    MdInventory,
    MdPeople,
    MdShoppingBag
} from "react-icons/md";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="brand">
                <div className="brand-icon">
                    <MdShoppingBag />
                </div>

                <h2>Stockify</h2>
            </div>

            <p className="menu-title">MAIN MENU</p>

            <nav className="sidebar-nav">

                <NavLink to="/" end>
                    <MdDashboard />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/products">
                    <MdInventory />
                    <span>Products</span>
                </NavLink>

                <NavLink to="/users">
                    <MdPeople />
                    <span>Users</span>
                </NavLink>

            </nav>

            <div className="sidebar-bottom">

                <div className="profile">

                    <div className="avatar">M</div>

                    <div>
                        <h4>Admin User</h4>
                        <span>Administrator</span>
                    </div>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;