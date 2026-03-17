import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../layout/Navbar';

export default function MyApplications() {

    const token = localStorage.getItem("token");
    const profileId = localStorage.getItem("profileId");
    const navigate = useNavigate();

    const [applications, setApplications] = useState(null);

    
    const [reviewForms, setReviewForms] = useState({});
    const [submittingReview, setSubmittingReview] = useState({});
    const [reviewedCompanies, setReviewedCompanies] = useState({});

    useEffect(() => {
        fetchMyApplications();
    }, []);

    async function fetchMyApplications() {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/jobApplication/myApplications/${profileId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (res.status === 404) {
                setApplications([]);
                return;
            }
            if (!res.ok) throw new Error("Failed to fetch applications");
            const data = await res.json();
            setApplications(data.data);
        } catch (error) {
            console.error("Error:", error);
            setApplications([]);
        }
    }

    
    const handleReviewChange = (applicationId, field, value) => {
        setReviewForms(prev => ({
            ...prev,
            [applicationId]: {
                ...prev[applicationId],
                [field]: value
            }
        }));
    };

    
    const handleSubmitReview = async (application) => {
        const companyId = application.job?.company?.id;
        const form = reviewForms[application.id] || {};

        if (!form.rating) {
            toast.error("Please select a rating");
            return;
        }
        if (!form.comment?.trim()) {
            toast.error("Please write a comment");
            return;
        }

        setSubmittingReview(prev => ({ ...prev, [application.id]: true }));
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/rating/addRating/${companyId}/${profileId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        rating: parseInt(form.rating),
                        comment: form.comment.trim()
                    })
                }
            );

            if (res.status === 409) {
                toast.warning("You have already reviewed this company!");
                setReviewedCompanies(prev => ({ ...prev, [companyId]: true }));
                return;
            }

            if (!res.ok) throw new Error("Failed to submit review");

            toast.success("Review submitted successfully! 🎉");
            setReviewedCompanies(prev => ({ ...prev, [companyId]: true }));
            setReviewForms(prev => ({ ...prev, [application.id]: {} }));

        } catch (error) {
            toast.error("Error submitting review");
            console.error(error);
        } finally {
            setSubmittingReview(prev => ({ ...prev, [application.id]: false }));
        }
    };

    if (applications === null) {
        return (
            <>
                <Navbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading your applications...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mt-4">

                <h2 className="mb-4">
                    <i className="bi bi-file-earmark-text"></i> My Applications
                </h2>

                {applications.length === 0 ? (
                    <div className="text-center mt-5">
                        <i className="bi bi-inbox fs-1 text-muted"></i>
                        <p className="mt-2 text-muted">You haven't applied for any jobs yet.</p>
                        <button
                            className="btn btn-primary mt-2"
                            onClick={() => navigate("/jobseeker")}
                        >
                            Browse Jobs
                        </button>
                    </div>
                ) : (
                    <div className="row">
                        {applications.map((application) => {
                            const companyId = application.job?.company?.id;
                            const alreadyReviewed = reviewedCompanies[companyId];
                            const form = reviewForms[application.id] || {};

                            return (
                                <div className="col-md-6 col-lg-4 mb-4" key={application.id}>
                                    <div className="card h-100 shadow-sm">
                                        <div className="card-body d-flex flex-column">

                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <h5 className="card-title text-primary fw-bold mb-0">
                                                    {application.job?.title}
                                                </h5>
                                                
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

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-building"></i> {application.job?.company?.companyName}
                                            </p>

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-geo-alt"></i> {application.job?.location}
                                            </p>

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-clock"></i> {application.job?.jobType?.replace("_", " ")}
                                            </p>

                                            <p className="text-muted small mb-1">
                                                <i className="bi bi-laptop"></i> {application.job?.workMode}
                                            </p>

                                            <p className="text-muted small mb-2">
                                                <i className="bi bi-cash"></i> {application.job?.salaryRange}
                                            </p>

                                            <p className="text-muted small mb-2">
                                                <i className="bi bi-calendar"></i> Applied on:{" "}
                                                {new Date(application.dateApplied).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </p>

                                            <div className="mt-auto">
                                                {application.job?.requiredSkill?.slice(0, 3).map(skill => (
                                                    <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                                                        {skill.skillName}
                                                    </span>
                                                ))}
                                                {application.job?.requiredSkill?.length > 3 && (
                                                    <span
                                                        className="badge bg-light text-dark border me-1 mb-1"
                                                        title={application.job.requiredSkill.slice(3).map(s => s.skillName).join(", ")}
                                                        style={{ cursor: "pointer" }}
                                                    >
                                                        +{application.job.requiredSkill.length - 3} more
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                className="btn btn-outline-primary mt-3"
                                                onClick={() => navigate(`/jobseeker/job/${application.job?.id}`)}
                                            >
                                                View Job Details
                                            </button>

                                            
                                            <hr className="mt-3 mb-2" />

                                            {alreadyReviewed ? (
                                                <p className="text-success small text-center mb-0">
                                                    <i className="bi bi-check-circle"></i> Review submitted
                                                </p>
                                            ) : (
                                                <div>
                                                    <p className="fw-bold small mb-2">
                                                        <i className="bi bi-star"></i> Rate this Company
                                                    </p>

                                                    
                                                    <div className="d-flex gap-1 mb-2">
                                                        {[1, 2, 3, 4, 5].map(star => (
                                                            <span
                                                                key={star}
                                                                style={{ cursor: "pointer", fontSize: "22px" }}
                                                                onClick={() => handleReviewChange(application.id, "rating", star)}
                                                            >
                                                                {form.rating >= star ? "⭐" : "☆"}
                                                            </span>
                                                        ))}
                                                    </div>

                                                   
                                                    <textarea
                                                        className="form-control form-control-sm mb-2"
                                                        rows={2}
                                                        placeholder="Write your review..."
                                                        value={form.comment || ""}
                                                        onChange={(e) => handleReviewChange(application.id, "comment", e.target.value)}
                                                    />

                                                    <button
                                                        className="btn btn-sm btn-primary w-100"
                                                        onClick={() => handleSubmitReview(application)}
                                                        disabled={submittingReview[application.id]}
                                                    >
                                                        {submittingReview[application.id] ? "Submitting..." : "Submit Review"}
                                                    </button>
                                                </div>
                                            )}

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