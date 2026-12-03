import { useState } from "react";

function ProductForm({ initialData, onSubmit, onClose }) {

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        price: initialData?.price || "",
        category: initialData?.category || "",
        stock: initialData?.stock || "",
        availability: initialData?.availability || "Available"
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(
        initialData?.imageUrl || ""
    );

    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {

        const selectedImage = e.target.files[0];

        if (!selectedImage) return;

        setImage(selectedImage);
        setPreview(URL.createObjectURL(selectedImage));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setSubmitting(true);

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            if (image) {
                data.append("image", image);
            }

            await onSubmit(data);

        } catch (error) {

            console.error("Product submission error:", error);

        } finally {

            setSubmitting(false);

        }
    };

    return (

        <div className="modal-overlay">

            <div className="form-modal">

                <div className="modal-header">

                    <h2>
                        {initialData ? "Edit Product" : "Add Product"}
                    </h2>

                    <button type="button" onClick={onClose}>
                        ×
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <label>Product Name</label>

                    <input
                        name="name"
                        placeholder="Enter product name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Price</label>

                    <input
                        name="price"
                        type="number"
                        min="0"
                        placeholder="Enter price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <label>Category</label>

                    <input
                        name="category"
                        placeholder="Enter category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <label>Stock</label>

                    <input
                        name="stock"
                        type="number"
                        min="0"
                        placeholder="Enter stock"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                    />

                    <label>Availability</label>

                    <select
                        name="availability"
                        value={formData.availability}
                        onChange={handleChange}
                    >

                        <option value="Available">
                            Available
                        </option>

                        <option value="Out of Stock">
                            Out of Stock
                        </option>

                    </select>

                    <label>Product Image</label>

                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        onChange={handleImageChange}
                    />

                    {preview && (

                        <div style={{ marginTop: "15px" }}>

                            <img
                                src={preview}
                                alt="Product Preview"
                                style={{
                                    width: "120px",
                                    height: "120px",
                                    objectFit: "cover",
                                    borderRadius: "10px"
                                }}
                            />

                        </div>

                    )}

                    <button
                        type="submit"
                        className="add-btn"
                        disabled={submitting}
                        style={{ marginTop: "20px" }}
                    >

                        {submitting
                            ? "Uploading..."
                            : initialData
                                ? "Update Product"
                                : "Add Product"
                        }

                    </button>

                </form>

            </div>

        </div>

    );
}

export default ProductForm;