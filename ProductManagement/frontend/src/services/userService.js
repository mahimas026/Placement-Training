import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// GET USERS
export const getUsers = () => API.get("/users");

// CREATE USER
export const createUser = (data) => API.post("/users", data);

// UPDATE USER
export const updateUser = (id, data) =>
    API.put(`/users/${id}`, data);

// DELETE USER
export const deleteUser = (id) =>
    API.delete(`/users/${id}`);