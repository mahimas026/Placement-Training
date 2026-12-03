import React, { useEffect, useState } from "react";

import {
    MdAdd,
    MdEdit,
    MdDelete,
    MdSearch,
    MdPeople
} from "react-icons/md";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from "../services/userService";

function Users() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editUser, setEditUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "Member"
    });

    // LOAD USERS
    const loadUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Users API Error:", error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // OPEN ADD FORM
    const handleAdd = () => {
        setEditUser(null);

        setFormData({
            name: "",
            email: "",
            role: "Member"
        });

        setShowForm(true);
    };

    // OPEN EDIT FORM
    const handleEdit = (user) => {
        setEditUser(user);

        setFormData({
            name: user.name,
            email: user.email,
            role: user.role
        });

        setShowForm(true);
    };

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // ADD / UPDATE USER
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editUser) {
                await updateUser(editUser._id, formData);
                alert("User updated successfully!");
            } else {
                await createUser(formData);
                alert("User added successfully!");
            }

            setShowForm(false);
            setEditUser(null);

            setLoading(true);
            await loadUsers();

        } catch (error) {
            console.error("User Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to save user"
            );
        }
    };

    // DELETE USER
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            await deleteUser(id);

            alert("User deleted successfully!");

            setLoading(true);
            await loadUsers();

        } catch (error) {
            console.error("Delete Error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to delete user"
            );
        }
    };

    // SEARCH
    const filteredUsers = users.filter(user =>
        (user.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (user.email || "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="page-content">

            <div className="products-heading">

                <div>
                    <h1>User Management</h1>
                    <p>Manage your Admin and Member accounts.</p>
                </div>

                <button className="add-btn" onClick={handleAdd}>
                    <MdAdd />
                    Add User
                </button>

            </div>

            <div className="product-toolbar">

                <div className="product-search">
                    <MdSearch />

                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <span>{filteredUsers.length} Users</span>

            </div>

            <div className="table-container">

                <table>

                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Created Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>
                                <td colSpan="5" className="empty">
                                    Loading users...
                                </td>
                            </tr>

                        ) : filteredUsers.length === 0 ? (

                            <tr>
                                <td colSpan="5" className="empty">
                                    No users found.
                                </td>
                            </tr>

                        ) : (

                            filteredUsers.map(user => (

                                <tr key={user._id}>

                                    <td>
                                        <strong>{user.name}</strong>
                                    </td>

                                    <td>{user.email}</td>

                                    <td>
                                        <span className={
                                            user.role === "Admin"
                                                ? "status available"
                                                : "status unavailable"
                                        }>
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <div className="action-buttons">

                                            <button
                                                className="edit-btn"
                                                onClick={() => handleEdit(user)}
                                            >
                                                <MdEdit />
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(user._id)}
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

            {/* ADD / EDIT USER MODAL */}

            {showForm && (

                <div className="modal-overlay">

                    <div className="form-modal">

                        <div className="modal-header">

                            <h2>
                                {editUser ? "Edit User" : "Add User"}
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                            >
                                ×
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter user name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label>Role</label>

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="Admin">Admin</option>
                                <option value="Member">Member</option>
                            </select>

                            <button
                                type="submit"
                                className="add-btn"
                                style={{ marginTop: "20px" }}
                            >
                                {editUser ? "Update User" : "Add User"}
                            </button>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Users;