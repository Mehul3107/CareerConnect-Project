import { Link, useNavigate } from "react-router-dom";

const CompanyNavbar = () => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <Link className="navbar-brand fw-bold" to="/company">
                    CareerConnect
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">

                    <ul className="navbar-nav me-auto">

                       <li className="nav-item">
                            <Link className="nav-link" to="/company/post-job">
                                <i className="bi bi-plus-circle"></i> Post Job
                            </Link>
                            </li>

                            <li className="nav-item">
                            <Link className="nav-link" to="/company/my-jobs">
                                <i className="bi bi-briefcase"></i> My Jobs
                            </Link>
                            </li>

                            <li className="nav-item">
                            <Link className="nav-link" to="/company/my-profile">
                                <i className="bi bi-building"></i> Company Profile
                            </Link>
                        </li>

                    </ul>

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

export default CompanyNavbar;