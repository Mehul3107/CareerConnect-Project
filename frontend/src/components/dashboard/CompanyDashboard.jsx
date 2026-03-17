import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CompanyNavbar from "../layout/CompanyNavbar";

function CompanyDashboard() {
    const navigate = useNavigate();
    const companyId = localStorage.getItem("companyId");
    const token = localStorage.getItem("token");

    const [stats, setStats] = useState(null);

    useEffect(() => {
        if (!companyId) {
            navigate("/company/profile");
            return;
        }
        fetchStats();
    }, []);

    async function fetchStats() {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/stats/company/${companyId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!res.ok) throw new Error("Failed to fetch stats");
            const data = await res.json();
            setStats(data.data);
        } catch (error) {
            console.error("Error fetching stats:", error);
        }
    }

    if (!stats) {
        return (
            <>
                <CompanyNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading dashboard...</p>
                </div>
            </>
        );
    }

    return (
        <div>
            <CompanyNavbar />
            <div className="container mt-4">

                <h2 className="mb-4">
                    <i className="bi bi-building"></i> Company Dashboard
                </h2>

                <div className="row g-4">

                    
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 h-100"
                            style={{ borderLeft: "4px solid #0d6efd" }}>
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-primary bg-opacity-10 p-3">
                                    <i className="bi bi-briefcase fs-3 text-primary"></i>
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">Total Jobs Posted</h6>
                                    <h2 className="fw-bold mb-0">{stats.totalJobs}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-success bg-opacity-10 p-3">
                                    <i className="bi bi-briefcase-fill fs-3 text-success"></i>
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">Open Jobs</h6>
                                    <h2 className="fw-bold mb-0 text-success">{stats.openJobs}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-danger bg-opacity-10 p-3">
                                    <i className="bi bi-x-circle fs-3 text-danger"></i>
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">Closed Jobs</h6>
                                    <h2 className="fw-bold mb-0 text-danger">{stats.closedJobs}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-info bg-opacity-10 p-3">
                                    <i className="bi bi-people fs-3 text-info"></i>
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">Total Applicants</h6>
                                    <h2 className="fw-bold mb-0 text-info">{stats.totalApplicants}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="col-md-4">
                        <div className="card shadow-sm border-0 h-100">
                            <div className="card-body d-flex align-items-center gap-3">
                                <div className="rounded-circle bg-warning bg-opacity-10 p-3">
                                    <i className="bi bi-person-check fs-3 text-warning"></i>
                                </div>
                                <div>
                                    <h6 className="text-muted mb-1">Total Hired</h6>
                                    <h2 className="fw-bold mb-0 text-warning">{stats.totalHired}</h2>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                
                <div className="mt-5">
                    <h5 className="mb-3 fw-bold">Quick Actions</h5>
                    <div className="d-flex gap-3 flex-wrap">
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate("/company/post-job")}
                        >
                            <i className="bi bi-plus-circle"></i> Post New Job
                        </button>
                        <button
                            className="btn btn-outline-primary"
                            onClick={() => navigate("/company/my-jobs")}
                        >
                            <i className="bi bi-list-ul"></i> View My Jobs
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default CompanyDashboard;