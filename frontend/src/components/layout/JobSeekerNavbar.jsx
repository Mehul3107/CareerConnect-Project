import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const JobSeekerNavbar = () => {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        fetchNotifications();
    }, []);

    async function fetchNotifications() {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/notification/getByUser/${userId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (res.status === 404) {
                setNotifications([]);
                setUnreadCount(0);
                return;
            }
            if (!res.ok) throw new Error("Failed to fetch notifications");
            const data = await res.json();
            setNotifications(data.data);
            setUnreadCount(data.data.filter(n => n.status === "UNREAD").length);
        } catch (error) {
            console.error("Error fetching notifications:", error);
        }
    }

    const handleMarkAsRead = async (notificationId) => {
        try {
            await fetch(
                `http://localhost:8080/api/v1/notification/markAsRead/${notificationId}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            
            setNotifications(prev =>
                prev.map(n => n.id === notificationId ? { ...n, status: "READ" } : n)
            );
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (error) {
            console.error("Error marking as read:", error);
        }
    };

    const handleMarkAllRead = async () => {
        const unread = notifications.filter(n => n.status === "UNREAD");
        await Promise.all(unread.map(n => handleMarkAsRead(n.id)));
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("profileId");
        localStorage.removeItem("role");
        localStorage.removeItem("companyId");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">

                <Link className="navbar-brand" to="/jobseeker">
                    CareerConnect
                </Link>

                <div className="navbar-nav d-flex align-items-center gap-2">

                    <li className="nav-item">
                        <Link className="nav-link" to="/jobseeker/my-applications">My Applications</Link>
                    </li>

                    <li className="nav-item">
                        <Link className="nav-link" to="/jobseeker/my-profile">My Profile</Link>
                    </li>

                    
                    <div className="position-relative">
                        <button
                            className="btn btn-outline-light position-relative"
                            onClick={() => {
                                setShowDropdown(prev => !prev);
                                if (!showDropdown) fetchNotifications(); 
                            }}
                        >
                            <i className="bi bi-bell"></i>
                            {unreadCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        
                        {showDropdown && (
                            <div
                                className="position-absolute bg-white shadow rounded p-0"
                                style={{
                                    right: 0,
                                    top: "45px",
                                    width: "320px",
                                    maxHeight: "400px",
                                    overflowY: "auto",
                                    zIndex: 1000,
                                    border: "1px solid #dee2e6"
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
                                    <strong className="text-dark">Notifications</strong>
                                    {unreadCount > 0 && (
                                        <button
                                            className="btn btn-sm btn-link text-decoration-none p-0"
                                            onClick={handleMarkAllRead}
                                        >
                                            Mark all read
                                        </button>
                                    )}
                                </div>

                                {notifications.length === 0 ? (
                                    <div className="text-center text-muted p-3 small">
                                        No notifications yet
                                    </div>
                                ) : (
                                    notifications.map(n => (
                                        <div
                                            key={n.id}
                                            className={`px-3 py-2 border-bottom ${n.status === "UNREAD" ? "bg-light" : ""}`}
                                            style={{ cursor: n.status === "UNREAD" ? "pointer" : "default" }}
                                            onClick={() => n.status === "UNREAD" && handleMarkAsRead(n.id)}
                                        >
                                            <p className="mb-1 small text-dark">{n.message}</p>
                                            <small className="text-muted">
                                                {new Date(n.dateCreated).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit"
                                                })}
                                            </small>
                                            {n.status === "UNREAD" && (
                                                <span className="badge bg-primary ms-2" style={{ fontSize: "10px" }}>New</span>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    <button
                        className="btn btn-danger"
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-right"></i> Logout
                    </button>

                </div>
            </div>
        </nav>
    );
};

export default JobSeekerNavbar;