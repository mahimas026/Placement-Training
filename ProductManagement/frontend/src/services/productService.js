import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// GET ALL PRODUCTS
export const getProducts = () => {
    return API.get("/products");
};

// CREATE PRODUCT WITH IMAGE
export const createProduct = (data) => {
    return API.post("/products", data);
};

// UPDATE PRODUCT
export const updateProduct = (id, data) => {
    return API.put(`/products/${id}`, data);
};

// DELETE PRODUCT
export const deleteProduct = (id) => {
    return API.delete(`/products/${id}`);
};

export default API;