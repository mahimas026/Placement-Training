import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDashboardData } from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const [dashboardData, setDashboardData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getDashboardData(user.role);
                setDashboardData(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (!user) {
        return null;
    }

    if (loading) {
        return <h2 className="loading">Loading Dashboard...</h2>;
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h2>My Dashboard</h2>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <div className="dashboard-content">
                <h1>
                    Welcome, {user.username}!
                </h1>

                <div className="role-card">
                    <h2>
                        {user.role === "admin"
                            ? "Admin Dashboard"
                            : "Member Dashboard"}
                    </h2>

                    <p>
                        Logged in as: <strong>{user.role}</strong>
                    </p>

                    <p>Email: {user.email}</p>
                </div>

                {error ? (
                    <p className="error">{error}</p>
                ) : (
                    <div className="success-card">
                        <h3>Dashboard Access Granted</h3>
                        <p>
                            {dashboardData?.message}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;