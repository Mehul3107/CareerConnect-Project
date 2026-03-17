import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CompanyNavbar from '../layout/CompanyNavbar';

export default function ApplicantProfile() {

    const { profileId } = useParams();
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);

    useEffect(() => {
        async function fetchProfile() {
            try {
                const res = await fetch(
                    `http://localhost:8080/api/v1/profile/getById/${profileId}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (!res.ok) throw new Error("Failed to fetch profile");
                const data = await res.json();
                setProfile(data.data);
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        }
        fetchProfile();
    }, [profileId]);

    if (!profile) {
        return (
            <>
                <CompanyNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading profile...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <CompanyNavbar />
            <div className="container mt-4 mb-5">

                <button
                    className="btn btn-outline-secondary mb-3"
                    onClick={() => navigate(-1)}
                >
                    <i className="bi bi-arrow-left"></i> Back
                </button>

                <h2 className="mb-4">
                    <i className="bi bi-person-circle"></i> Applicant Profile
                </h2>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Basic Information</h5>
                    <div className="d-flex align-items-center gap-3 mb-3">
                        <div
                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                            style={{ width: "60px", height: "60px", fontSize: "24px" }}>
                            {profile.user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h5 className="mb-0 fw-bold">{profile.user?.name}</h5>
                            <small className="text-muted">{profile.user?.email}</small>
                        </div>
                    </div>
                    <p><i className="bi bi-telephone"></i> <strong>Phone:</strong> {profile.user?.phone}</p>
                    <p><i className="bi bi-briefcase"></i> <strong>Preferred Job Type:</strong> {profile.preferredJobType?.replace("_", " ")}</p>
                    <p>
                        <i className="bi bi-linkedin"></i> <strong>LinkedIn:</strong>{" "}
                        {profile.linkedinProfile ? (
                            <a href={profile.linkedinProfile} target="_blank" rel="noreferrer">
                                {profile.linkedinProfile}
                            </a>
                        ) : "Not provided"}
                    </p>
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Skills</h5>
                    {!profile.skills || profile.skills.length === 0 ? (
                        <p className="text-muted small">No skills listed.</p>
                    ) : (
                        profile.skills.map(skill => (
                            <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                                {skill.skillName}
                            </span>
                        ))
                    )}
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Education</h5>
                    {!profile.educations || profile.educations.length === 0 ? (
                        <p className="text-muted small">No education listed.</p>
                    ) : (
                        profile.educations.map(edu => (
                            <div key={edu.id} className="border rounded p-3 mb-2">
                                <h6 className="fw-bold mb-1">{edu.degree}</h6>
                                <p className="mb-1 text-muted">{edu.institution}</p>
                                <small className="text-muted">
                                    {edu.startYear} — {edu.endYear} | Grade: {edu.grade}
                                </small>
                            </div>
                        ))
                    )}
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Experience</h5>
                    {!profile.experiences || profile.experiences.length === 0 ? (
                        <p className="text-muted small">No experience listed.</p>
                    ) : (
                        profile.experiences.map(exp => (
                            <div key={exp.id} className="border rounded p-3 mb-2">
                                <h6 className="fw-bold mb-1">{exp.role}</h6>
                                <p className="mb-1 text-muted">{exp.companyName}</p>
                                <small className="text-muted">
                                    {exp.startDate} — {exp.endDate || "Present"}
                                </small>
                                {exp.description && (
                                    <p className="text-muted small mt-1 mb-0">{exp.description}</p>
                                )}
                            </div>
                        ))
                    )}
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Certifications</h5>
                    {!profile.certifications || profile.certifications.length === 0 ? (
                        <p className="text-muted small">No certifications listed.</p>
                    ) : (
                        profile.certifications.map(cert => (
                            <div key={cert.id} className="border rounded p-3 mb-2">
                                <h6 className="fw-bold mb-1">{cert.name}</h6>
                                <p className="mb-1 text-muted">Issued by: {cert.issuedBy}</p>
                                <small className="text-muted">Date: {cert.issueDate}</small>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </>
    );
}