import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CompanyNavbar from '../layout/CompanyNavbar';

export default function MyJobs() {

    const [jobs, setJobs] = useState(null);
    const companyId = localStorage.getItem("companyId");
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchMyJobs() {
            try {
                const response = await fetch(
                    `http://localhost:8080/api/v1/job/MyJobs/${companyId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (!response.ok) throw new Error("Failed to fetch jobs");
                const data = await response.json();
                setJobs(data.data);
            } catch (error) {
                console.error("Error fetching jobs:", error);
                setJobs([]);
            }
        }
        fetchMyJobs();
    }, []);

    if (jobs === null) {
        return (
            <>
                <CompanyNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading your jobs...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <CompanyNavbar />
            <div className="container mt-4">

                <h3 className="mb-4">
                    <i className="bi bi-briefcase"></i> My Posted Jobs
                </h3>

                {jobs.length === 0 ? (
                    <div className="text-center mt-5">
                        <i className="bi bi-inbox fs-1 text-muted"></i>
                        <p className="mt-2 text-muted">You haven't posted any jobs yet.</p>
                    </div>
                ) : (
                    <div className="row">
                        {jobs.map((job) => {

                            const statusClass =
                                job.status === "OPEN" ? "bg-success" :
                                job.status === "CLOSED" ? "bg-danger" :
                                "bg-secondary";

                            return (
                                <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
                                    <div className="card h-100 shadow-sm position-relative">

                                        <span className={`badge ${statusClass} position-absolute top-0 end-0 m-2`}>
                                            {job.status}
                                        </span>

                                        <div className="card-body d-flex flex-column">

                                            <h5 className="card-title text-primary fw-bold">
                                                {job.title}
                                            </h5>

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-geo-alt"></i> {job.location}
                                            </p>

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-clock"></i> {job.jobType?.replace("_", " ")}
                                            </p>

                                            <p className="text-muted small mb-2">
                                                <i className="bi bi-laptop"></i> {job.workMode?.replace("_", " ")}
                                            </p>

                                            <p className="card-text text-muted flex-grow-1">
                                                {job.description?.substring(0, 100)}...
                                            </p>

                                            <button
                                                className="btn btn-outline-primary mt-3"
                                                onClick={() => navigate(`/company/applicants/${job.id}`)} 
                                            >
                                                View Details & Applicants
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}