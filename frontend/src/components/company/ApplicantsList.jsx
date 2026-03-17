import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import CompanyNavbar from '../layout/CompanyNavbar';

export default function ApplicantsList() {

    const { jobId } = useParams();
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [applicants, setApplicants] = useState(null);
    const [closing, setClosing] = useState(false);

    useEffect(() => {
        async function fetchJobAndApplicants() {
            try {
                const jobRes = await fetch(
                    `http://localhost:8080/api/v1/job/${jobId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (!jobRes.ok) throw new Error("Failed to fetch job");
                const jobData = await jobRes.json();
                setJob(jobData.data);

                const appRes = await fetch(
                    `http://localhost:8080/api/v1/jobApplication/getApplications/${jobId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (appRes.status === 404) {
                    setApplicants([]);
                    return;
                }
                if (!appRes.ok) throw new Error("Failed to fetch applicants");
                const appData = await appRes.json();
                setApplicants(appData.data);

            } catch (error) {
                console.error("Error:", error);
                setApplicants([]);
            }
        }

        fetchJobAndApplicants();
    }, [jobId]);

    const handleCloseJob = async () => {
        if (!window.confirm("Are you sure you want to close this job? This cannot be undone.")) return;

        setClosing(true);
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/job/close/${jobId}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            if (!res.ok) throw new Error("Failed to close job");
            const data = await res.json();
            setJob(data.data);
            toast.success("Job has been closed successfully");
        } catch (error) {
            toast.error("Error closing job");
            console.error(error);
        } finally {
            setClosing(false);
        }
    };

    const handleDownloadResume = async (fileName) => {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/jobApplication/downloadResume/${fileName}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!res.ok) throw new Error("Failed to download resume");
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            toast.error("Error downloading resume");
            console.error(error);
        }
    };

    const handleUpdateStatus = async (applicationId, newStatus) => {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/jobApplication/updateStatus/${applicationId}/${newStatus}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` }
                }
            );
            if (!res.ok) throw new Error("Failed to update status");
            setApplicants(prev =>
                prev.map(app =>
                    app.id === applicationId ? { ...app, status: newStatus } : app
                )
            );
            toast.success(`Status updated to ${newStatus}`);
        } catch (error) {
            toast.error("Error updating status");
            console.error(error);
        }
    };

    if (job === null) {
        return (
            <>
                <CompanyNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <CompanyNavbar />
            <div className="container mt-4">

                <div className="card shadow-sm p-4 mb-4">
                    <div className="d-flex justify-content-between align-items-start">
                        <h3 className="text-danger fw-bold">{job.title}</h3>
                        <div className="d-flex align-items-center gap-2">
                            <span className={`badge ${job.status === "OPEN" ? "bg-success" : "bg-danger"}`}>
                                {job.status}
                            </span>
                            {job.status === "OPEN" && (
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={handleCloseJob}
                                    disabled={closing}
                                >
                                    {closing ? "Closing..." : "Close Job"}
                                </button>
                            )}
                            {job.status === "CLOSED" && (
                                <span className="text-muted small fst-italic">
                                    This job is permanently closed
                                </span>
                            )}
                        </div>
                    </div>

                    <hr />

                    <div className="row">
                        <div className="col-md-6">
                            <p><i className="bi bi-geo-alt"></i> <strong>Location:</strong> {job.location}</p>
                            <p><i className="bi bi-clock"></i> <strong>Job Type:</strong> {job.jobType?.replace("_", " ")}</p>
                            <p><i className="bi bi-laptop"></i> <strong>Work Mode:</strong> {job.workMode}</p>
                        </div>
                        <div className="col-md-6">
                            <p><i className="bi bi-cash"></i> <strong>Salary:</strong> {job.salaryRange}</p>
                            <p><i className="bi bi-bar-chart"></i> <strong>Experience:</strong> {job.requiredExperience} year(s)</p>
                        </div>
                    </div>

                    <p><strong>Description:</strong> {job.description}</p>

                    <div>
                        <strong>Required Skills:</strong>
                        <div className="mt-1">
                            {job.requiredSkill?.map(skill => (
                                <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                                    {skill.skillName}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <h4 className="mb-3">
                    <i className="bi bi-people"></i> Applicants
                    <span className="badge bg-primary ms-2">{applicants?.length || 0}</span>
                </h4>

                {applicants === null ? (
                    <div className="text-center">
                        <div className="spinner-border text-primary" role="status" />
                    </div>
                ) : applicants.length === 0 ? (
                    <div className="text-center mt-3">
                        <i className="bi bi-inbox fs-1 text-muted"></i>
                        <p className="mt-2 text-muted">No applicants yet for this job.</p>
                    </div>
                ) : (
                    <div className="row">
                        {applicants.map((application) => (
                            <div className="col-md-6 col-lg-4 mb-3" key={application.id}>
                                <div className="card shadow-sm p-3 d-flex flex-column">

                                    <div className="d-flex align-items-center gap-3 mb-2">
                                        <div
                                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                            style={{ width: "45px", height: "45px", fontSize: "18px" }}>
                                            {application.jobSeekerProfile?.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h6 className="mb-0 fw-bold">
                                                {application.jobSeekerProfile?.user?.name}
                                            </h6>
                                            <small className="text-muted">
                                                {application.jobSeekerProfile?.user?.email}
                                            </small>
                                        </div>
                                    </div>

                                    <p className="text-muted small mb-1">
                                        <i className="bi bi-telephone"></i> {application.jobSeekerProfile?.user?.phone}
                                    </p>

                                    <p className="text-muted small mb-1">
                                        <i className="bi bi-briefcase"></i> {application.jobSeekerProfile?.preferredJobType?.replace("_", " ")}
                                    </p>

                                    <p className="text-muted small mb-2">
                                        <i className="bi bi-linkedin"></i> {application.jobSeekerProfile?.linkedinProfile || "Not provided"}
                                    </p>

                                    <div className="mb-2">
                                        {application.jobSeekerProfile?.skills?.slice(0, 3).map(skill => (
                                            <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                                                {skill.skillName}
                                            </span>
                                        ))}
                                        {application.jobSeekerProfile?.skills?.length > 3 && (
                                            <span
                                                className="badge bg-light text-dark border"
                                                title={application.jobSeekerProfile.skills.slice(3).map(s => s.skillName).join(", ")}
                                                style={{ cursor: "pointer" }}
                                            >
                                                +{application.jobSeekerProfile.skills.length - 3} more
                                            </span>
                                        )}
                                    </div>

                                    
                                    <div className="mt-1 mb-1">
                                        <span className={`badge ${
                                            application.status === "APPLIED" ? "bg-warning text-dark" :
                                            application.status === "SHORTLISTED" ? "bg-info text-dark" :
                                            application.status === "HIRED" ? "bg-success" :
                                            application.status === "REJECTED" ? "bg-danger" :
                                            "bg-secondary"
                                        }`}>
                                            {application.status}
                                        </span>
                                    </div>

                                    
                                    {application.status === "APPLIED" && (
                                        <button
                                            className="btn btn-sm btn-outline-info mt-2 w-100"
                                            onClick={() => handleUpdateStatus(application.id, "SHORTLISTED")}
                                        >
                                            Move to Shortlisted
                                        </button>
                                    )}

                                    
                                    {application.status === "SHORTLISTED" && (
                                        <div className="d-flex gap-2 mt-2">
                                            <button
                                                className="btn btn-sm btn-outline-success w-50"
                                                onClick={() => handleUpdateStatus(application.id, "HIRED")}
                                            >
                                                Hire
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline-danger w-50"
                                                onClick={() => handleUpdateStatus(application.id, "REJECTED")}
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}

                                    
                                    {(application.status === "HIRED" || application.status === "REJECTED") && (
                                        <p className="text-muted small fst-italic mt-2 mb-0">
                                            Status is final — no further changes
                                        </p>
                                    )}

                                    
                                    <button
                                        className="btn btn-sm btn-outline-primary mt-2 w-100"
                                        onClick={() => navigate(`/company/applicant-profile/${application.jobSeekerProfile?.id}`)}
                                    >
                                        <i className="bi bi-person"></i> View Profile
                                    </button>

                                    
                                    {application.jobSeekerProfile?.resumeFileName && (
                                        <button
                                            className="btn btn-sm btn-outline-success mt-2 w-100"
                                            onClick={() => handleDownloadResume(application.jobSeekerProfile.resumeFileName)}
                                        >
                                            <i className="bi bi-download"></i> Download Resume
                                        </button>
                                    )}

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}