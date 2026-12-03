
import React, { useEffect, useState } from "react";

import {
    MdAdd,
    MdEdit,
    MdDelete,
    MdSearch
} from "react-icons/md";

import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from "../services/productService";

import ProductForm from "../components/ProductForm";

function Products() {

    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    // LOAD PRODUCTS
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

            console.error("Products API Error:", error);
            setProducts([]);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    // ADD / UPDATE PRODUCT
    const handleSubmit = async (data) => {

        try {

            if (editProduct) {

                await updateProduct(editProduct._id, data);
                alert("Product updated successfully!");

            } else {

                await createProduct(data);
                alert("Product added successfully!");

            }

            setShowForm(false);
            setEditProduct(null);

            setLoading(true);
            await loadProducts();

        } catch (error) {

            console.error("PRODUCT API ERROR:", error);
            console.error("Server response:", error.response?.data);

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Something went wrong"
            );

        }
    };

    // EDIT PRODUCT
    const handleEdit = (product) => {
        setEditProduct(product);
        setShowForm(true);
    };

    // DELETE PRODUCT
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProduct(id);
            alert("Product deleted successfully!");

            setLoading(true);
            await loadProducts();

        } catch (error) {

            console.error("Delete Error:", error);
            alert("Unable to delete product");

        }
    };

    // SEARCH PRODUCTS
    const filteredProducts = products.filter(product => {

        const name = (product.name || "").toLowerCase();
        const category = (product.category || "").toLowerCase();
        const searchValue = search.toLowerCase();

        return (
            name.includes(searchValue) ||
            category.includes(searchValue)
        );

    });

    return (

        <div className="page-content">

            {/* PAGE HEADING */}

            <div className="products-heading">

                <div>
                    <h1>Product Management</h1>
                    <p>Manage and organize your products.</p>
                </div>

                <button
                    className="add-btn"
                    onClick={() => {
                        setEditProduct(null);
                        setShowForm(true);
                    }}
                >
                    <MdAdd />
                    Add Product
                </button>

            </div>


            {/* SEARCH TOOLBAR */}

            <div className="product-toolbar">

                <div className="product-search">

                    <MdSearch />

                    <input
                        placeholder="Search products or categories..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

                <span>{filteredProducts.length} Products</span>

            </div>


            {/* PRODUCTS TABLE */}

            <div className="table-container">

                <table>

                    <thead>

                        <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Availability</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>
                                <td colSpan="7" className="empty">
                                    Loading products...
                                </td>
                            </tr>

                        ) : filteredProducts.length === 0 ? (

                            <tr>
                                <td colSpan="7" className="empty">
                                    No products found.
                                </td>
                            </tr>

                        ) : (

                            filteredProducts.map(product => (

                                <tr key={product._id}>

                                    {/* CLOUDINARY IMAGE */}

                                    <td>

                                        {product.imageUrl ? (

                                            <img
                                                src={product.imageUrl}
                                                alt={product.name}
                                                className="product-image"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = "none";
                                                }}
                                            />

                                        ) : (

                                            <div className="no-image">
                                                No Image
                                            </div>

                                        )}

                                    </td>


                                    {/* PRODUCT NAME */}

                                    <td>
                                        <strong>{product.name}</strong>
                                    </td>


                                    {/* CATEGORY */}

                                    <td>{product.category}</td>


                                    {/* PRICE */}

                                    <td>₹{product.price}</td>


                                    {/* STOCK */}

                                    <td>{product.stock}</td>


                                    {/* AVAILABILITY */}

                                    <td>

                                        <span className={
                                            product.availability === "Available"
                                                ? "status available"
                                                : "status unavailable"
                                        }>
                                            {product.availability}
                                        </span>

                                    </td>


                                    {/* ACTIONS */}

                                    <td>

                                        <div className="action-buttons">

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(product)}
                                                title="Edit Product"
                                            >
                                                <MdEdit />
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(product._id)}
                                                title="Delete Product"
                                            >
                                                <MdDelete />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>


            {/* ADD / EDIT PRODUCT MODAL */}

            {showForm && (

                <ProductForm
                    initialData={editProduct}
                    onSubmit={handleSubmit}
                    onClose={() => {
                        setShowForm(false);
                        setEditProduct(null);
                    }}
                />

            )}

        </div>

    );

}

export default Products;