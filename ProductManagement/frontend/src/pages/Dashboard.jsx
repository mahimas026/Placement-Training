import React, { useEffect, useState } from "react";

import {
    MdInventory,
    MdCheckCircle,
    MdRemoveShoppingCart,
    MdCategory
} from "react-icons/md";

import { getProducts } from "../services/productService";

function Dashboard() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {

        try {
            const response = await getProducts();
            const data = response.data;

            if (Array.isArray(data)) {
                setProducts(data);
            } else if (Array.isArray(data.products)) {
                setProducts(data.products);
            } else if (Array.isArray(data.data)) {
                setProducts(data.data);
            } else {
                console.error("Unexpected API response:", data);
                setProducts([]);
            }

        } catch (error) {
            console.error("Dashboard API Error:", error);
            setProducts([]);

        } finally {
            setLoading(false);
        }

    };

    const available = products.filter(
        p => p.availability === "Available"
    ).length;

    const outOfStock = products.filter(
        p => p.availability === "Out of Stock"
    ).length;

    const totalStock = products.reduce(
        (total, p) => total + Number(p.stock || 0),
        0
    );

    const cards = [
        {
            title: "Total Products",
            value: products.length,
            icon: <MdInventory />,
            className: "purple"
        },
        {
            title: "Available Products",
            value: available,
            icon: <MdCheckCircle />,
            className: "green"
        },
        {
            title: "Out of Stock",
            value: outOfStock,
            icon: <MdRemoveShoppingCart />,
            className: "orange"
        },
        {
            title: "Total Stock",
            value: totalStock,
            icon: <MdCategory />,
            className: "blue"
        }
    ];

    return (
        <div className="page-content">

            <div className="welcome-section">
                <div>
                    <h1>Welcome back, Admin! 👋</h1>
                    <p>
                        Here's what's happening with your inventory today.
                    </p>
                </div>
            </div>

            <div className="stats-grid">

                {cards.map((card, index) => (

                    <div className="stat-card" key={index}>

                        <div className={`stat-icon ${card.className}`}>
                            {card.icon}
                        </div>

                        <div>
                            <p>{card.title}</p>
                            <h2>{loading ? "..." : card.value}</h2>
                        </div>

                    </div>

                ))}

            </div>

            <div className="recent-section">

                <div className="section-heading">
                    <h2>Recent Products</h2>
                    <span>{products.length} products</span>
                </div>

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="empty">
                                        Loading products...
                                    </td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="empty">
                                        No products found.
                                    </td>
                                </tr>
                            ) : (

                                products.slice(-5).reverse().map(product => (

                                    <tr key={product._id}>
                                        <td>{product.name}</td>
                                        <td>{product.category}</td>
                                        <td>₹{product.price}</td>
                                        <td>{product.stock}</td>
                                        <td>
                                            <span className={
                                                product.availability === "Available"
                                                    ? "status available"
                                                    : "status unavailable"
                                            }>
                                                {product.availability}
                                            </span>
                                        </td>
                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;