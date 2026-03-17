import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../layout/Navbar';

export default function MyProfile() {

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");
    const profileId = localStorage.getItem("profileId");

    const [profile, setProfile] = useState(null);
    const [skills, setSkills] = useState([]);
    const [allSkills, setAllSkills] = useState([]);
    const [pendingSkills, setPendingSkills] = useState([]);

    const [preferredJobType, setPreferredJobType] = useState("");
    const [linkedinProfile, setLinkedinProfile] = useState("");
    const [resumeFile, setResumeFile] = useState(null);
    const [updatingProfile, setUpdatingProfile] = useState(false);

    const [certName, setCertName] = useState("");
    const [certIssuedBy, setCertIssuedBy] = useState("");
    const [certIssueDate, setCertIssueDate] = useState("");
    const [addingCert, setAddingCert] = useState(false);

    const [degree, setDegree] = useState("");
    const [institution, setInstitution] = useState("");
    const [startYear, setStartYear] = useState("");
    const [endYear, setEndYear] = useState("");
    const [grade, setGrade] = useState("");
    const [addingEdu, setAddingEdu] = useState(false);

    const [companyName, setCompanyName] = useState("");
    const [role, setRole] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [description, setDescription] = useState("");
    const [addingExp, setAddingExp] = useState(false);

    const [skillSearch, setSkillSearch] = useState("");
    const [addingSkill, setAddingSkill] = useState(false);

    useEffect(() => {
        fetchProfile();
        fetchAllSkills();
    }, []);

    async function fetchProfile() {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/profile/getByUser/${userId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!res.ok) throw new Error("Failed to fetch profile");
            const data = await res.json();
            setProfile(data.data);
            setPreferredJobType(data.data.preferredJobType || "");
            setLinkedinProfile(data.data.linkedinProfile || "");
            setSkills(data.data.skills || []);
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    }

    async function fetchAllSkills() {
        try {
            const res = await fetch(
                "http://localhost:8080/api/v1/skill/all-skills",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!res.ok) throw new Error("Failed to fetch skills");
            const data = await res.json();
            setAllSkills(data.data || []);
        } catch (error) {
            console.error("Error fetching skills:", error);
        }
    }

    
    const handleUpdateProfile = async () => {
        setUpdatingProfile(true);
        try {
            const formData = new FormData();
            formData.append("preferredJobType", preferredJobType);
            formData.append("linkedinProfile", linkedinProfile);
            skills.forEach(s => formData.append("skillIds", s.id)); 
            if (resumeFile) formData.append("resumeFile", resumeFile);

            const res = await fetch(
                `http://localhost:8080/api/v1/profile/update/${userId}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` },
                    body: formData
                }
            );
            if (!res.ok) throw new Error("Failed to update profile");
            toast.success("Profile updated successfully!");
            fetchProfile();
        } catch (error) {
            toast.error("Error updating profile");
        } finally {
            setUpdatingProfile(false);
        }
    };

    
    const handleAddSkill = async () => {
        if (pendingSkills.length === 0) return;
        setAddingSkill(true);
        try {
            const formData = new FormData();
            formData.append("preferredJobType", preferredJobType);
            formData.append("linkedinProfile", linkedinProfile);

            
            const allSkillIds = [
                ...skills.map(s => s.id),
                ...pendingSkills.filter(s => s.id).map(s => s.id)
            ];
            allSkillIds.forEach(id => formData.append("skillIds", id));

            const res = await fetch(
                `http://localhost:8080/api/v1/profile/update/${userId}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` },
                    body: formData
                }
            );
            if (!res.ok) throw new Error("Failed to save skills");
            toast.success("Skills saved!");
            setPendingSkills([]);
            setSkillSearch("");
            fetchProfile();
        } catch (error) {
            toast.error("Error saving skills");
        } finally {
            setAddingSkill(false);
        }
    };

    
    const handleAddCustomSkill = async () => {
        if (skillSearch.trim().length < 2) return;
        setAddingSkill(true);
        try {
            const formData = new FormData();
            formData.append("preferredJobType", preferredJobType);
            formData.append("linkedinProfile", linkedinProfile);

            
            skills.forEach(s => formData.append("skillIds", s.id));
            formData.append("newSkillNames", skillSearch.trim());

            const res = await fetch(
                `http://localhost:8080/api/v1/profile/update/${userId}`,
                {
                    method: "PUT",
                    headers: { Authorization: `Bearer ${token}` },
                    body: formData
                }
            );
            if (!res.ok) throw new Error("Failed to add custom skill");
            toast.success(`"${skillSearch}" added!`);
            setSkillSearch("");
            fetchProfile();
            fetchAllSkills();
        } catch (error) {
            toast.error("Error adding custom skill");
        } finally {
            setAddingSkill(false);
        }
    };

    
    const handleAddCertification = async () => {
        if (!certName || !certIssuedBy || !certIssueDate) {
            toast.error("Please fill all certification fields");
            return;
        }
        setAddingCert(true);
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/certification/addCertificate/${profileId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: certName,
                        issuedBy: certIssuedBy,
                        issueDate: certIssueDate
                    })
                }
            );
            if (!res.ok) throw new Error("Failed to add certification");
            toast.success("Certification added!");
            setCertName(""); setCertIssuedBy(""); setCertIssueDate("");
            fetchProfile();
        } catch (error) {
            toast.error("Error adding certification");
        } finally {
            setAddingCert(false);
        }
    };

    
    const handleAddEducation = async () => {
        if (!degree || !institution || !startYear || !endYear || !grade) {
            toast.error("Please fill all education fields");
            return;
        }
        setAddingEdu(true);
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/education/addEducation/${profileId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ degree, institution, startYear, endYear, grade })
                }
            );
            if (!res.ok) throw new Error("Failed to add education");
            toast.success("Education added!");
            setDegree(""); setInstitution(""); setStartYear(""); setEndYear(""); setGrade("");
            fetchProfile();
        } catch (error) {
            toast.error("Error adding education");
        } finally {
            setAddingEdu(false);
        }
    };

    
    const handleAddExperience = async () => {
        if (!companyName || !role || !startDate) {
            toast.error("Please fill required experience fields");
            return;
        }
        setAddingExp(true);
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/experience/addExperience/${profileId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        companyName, role, startDate,
                        endDate: endDate || null,
                        description
                    })
                }
            );
            if (!res.ok) throw new Error("Failed to add experience");
            toast.success("Experience added!");
            setCompanyName(""); setRole(""); setStartDate(""); setEndDate(""); setDescription("");
            fetchProfile();
        } catch (error) {
            toast.error("Error adding experience");
        } finally {
            setAddingExp(false);
        }
    };

    if (!profile) {
        return (
            <>
                <Navbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading profile...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />
            <div className="container mt-4 mb-5">

                <h2 className="mb-4"><i className="bi bi-person-circle"></i> My Profile</h2>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Basic Information</h5>
                    <p><strong>Name:</strong> {profile.user?.name}</p>
                    <p><strong>Email:</strong> {profile.user?.email}</p>
                    <p><strong>Phone:</strong> {profile.user?.phone}</p>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Preferred Job Type</label>
                        <select
                            className="form-select"
                            value={preferredJobType}
                            onChange={(e) => setPreferredJobType(e.target.value)}
                        >
                            <option value="">Select Job Type</option>
                            <option value="FULL_TIME">Full Time</option>
                            <option value="PART_TIME">Part Time</option>
                            <option value="CONTRACT">Contract</option>
                            <option value="INTERNSHIP">Internship</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">LinkedIn Profile</label>
                        <input
                            type="text"
                            className="form-control"
                            value={linkedinProfile}
                            onChange={(e) => setLinkedinProfile(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold">Update Resume</label>
                        <input
                            type="file"
                            className="form-control"
                            accept=".pdf"
                            onChange={(e) => setResumeFile(e.target.files[0])}
                        />
                        {profile.resumeFileName && (
                            <small className="text-muted">Current: {profile.resumeFileName}</small>
                        )}
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleUpdateProfile}
                        disabled={updatingProfile}
                    >
                        {updatingProfile ? "Updating..." : "Update Profile"}
                    </button>
                </div>

               
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Skills</h5>

                    
                    <div className="mb-3">
                        {skills.length === 0 ? (
                            <p className="text-muted small">No skills added yet.</p>
                        ) : (
                            skills.map(skill => (
                                <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                                    {skill.skillName}
                                </span>
                            ))
                        )}
                    </div>

                    <hr />
                    <h6 className="fw-bold">Add Skills</h6>

                    
                    <div className="mb-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search skills (e.g. React, Java)..."
                            value={skillSearch}
                            onChange={(e) => setSkillSearch(e.target.value)}
                        />
                    </div>

                    
                    {skillSearch.trim().length > 0 && (
                        <div className="border rounded mb-2" style={{ maxHeight: "180px", overflowY: "auto" }}>
                            {allSkills.filter(s =>
                                s.skillName.toLowerCase().includes(skillSearch.toLowerCase()) &&
                                !skills.some(ps => ps.id === s.id) &&
                                !pendingSkills.some(ps => ps.id === s.id)
                            ).length === 0 ? (
                                <div className="p-2 text-muted small">
                                    No match — press <strong>"Add Custom"</strong> to add <strong>"{skillSearch}"</strong> as new skill
                                </div>
                            ) : (
                                allSkills
                                    .filter(s =>
                                        s.skillName.toLowerCase().includes(skillSearch.toLowerCase()) &&
                                        !skills.some(ps => ps.id === s.id) &&
                                        !pendingSkills.some(ps => ps.id === s.id)
                                    )
                                    .map(skill => (
                                        <div
                                            key={skill.id}
                                            className="p-2 border-bottom"
                                            style={{ cursor: "pointer" }}
                                            onMouseEnter={e => e.currentTarget.style.background = "#f0f0f0"}
                                            onMouseLeave={e => e.currentTarget.style.background = "white"}
                                            onClick={() => {
                                                setPendingSkills(prev => [...prev, skill]);
                                                setSkillSearch("");
                                            }}
                                        >
                                            {skill.skillName}
                                        </div>
                                    ))
                            )}
                        </div>
                    )}

                    
                    {pendingSkills.length > 0 && (
                        <div className="mb-2">
                            <small className="text-muted">Selected (not saved yet):</small>
                            <div className="mt-1">
                                {pendingSkills.map((skill, index) => (
                                    <span key={index} className="badge bg-primary me-1 mb-1">
                                        {skill.skillName}
                                        <span
                                            className="ms-1"
                                            style={{ cursor: "pointer" }}
                                            onClick={() => setPendingSkills(prev => prev.filter((_, i) => i !== index))}
                                        >
                                            ✕
                                        </span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="d-flex gap-2 flex-wrap">
                        
                        <button
                            className="btn btn-outline-primary"
                            onClick={handleAddSkill}
                            disabled={addingSkill || pendingSkills.length === 0}
                        >
                            {addingSkill ? "Saving..." : `Save Skills (${pendingSkills.length})`}
                        </button>

                        
                        {skillSearch.trim().length >= 2 &&
                            !allSkills.some(s => s.skillName.toLowerCase() === skillSearch.toLowerCase()) && (
                            <button
                                className="btn btn-outline-secondary"
                                onClick={handleAddCustomSkill}
                                disabled={addingSkill}
                            >
                                Add Custom: "{skillSearch}"
                            </button>
                        )}
                    </div>
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Certifications</h5>

                    {!profile.certifications || profile.certifications.length === 0 ? (
                        <p className="text-muted small">No certifications added yet.</p>
                    ) : (
                        profile.certifications.map(cert => (
                            <div key={cert.id} className="border rounded p-2 mb-2">
                                <strong>{cert.name}</strong> — {cert.issuedBy}
                                <span className="text-muted small ms-2">{cert.issueDate}</span>
                            </div>
                        ))
                    )}

                    <hr />
                    <h6 className="fw-bold">Add Certification</h6>
                    <div className="row g-2">
                        <div className="col-md-4">
                            <input type="text" className="form-control" placeholder="Certificate name"
                                value={certName} onChange={(e) => setCertName(e.target.value)} />
                        </div>
                        <div className="col-md-4">
                            <input type="text" className="form-control" placeholder="Issued by"
                                value={certIssuedBy} onChange={(e) => setCertIssuedBy(e.target.value)} />
                        </div>
                        <div className="col-md-3">
                            <input type="date" className="form-control"
                                value={certIssueDate} onChange={(e) => setCertIssueDate(e.target.value)} />
                        </div>
                        <div className="col-md-1">
                            <button className="btn btn-outline-primary w-100"
                                onClick={handleAddCertification} disabled={addingCert}>
                                {addingCert ? "..." : "Add"}
                            </button>
                        </div>
                    </div>
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Education</h5>

                    {!profile.educations || profile.educations.length === 0 ? (
                        <p className="text-muted small">No education added yet.</p>
                    ) : (
                        profile.educations.map(edu => (
                            <div key={edu.id} className="border rounded p-2 mb-2">
                                <strong>{edu.degree}</strong> — {edu.institution}
                                <span className="text-muted small ms-2">{edu.startYear} - {edu.endYear}</span>
                                <span className="text-muted small ms-2">Grade: {edu.grade}</span>
                            </div>
                        ))
                    )}

                    <hr />
                    <h6 className="fw-bold">Add Education</h6>
                    <div className="row g-2">
                        <div className="col-md-3">
                            <input type="text" className="form-control" placeholder="Degree"
                                value={degree} onChange={(e) => setDegree(e.target.value)} />
                        </div>
                        <div className="col-md-3">
                            <input type="text" className="form-control" placeholder="Institution"
                                value={institution} onChange={(e) => setInstitution(e.target.value)} />
                        </div>
                        <div className="col-md-2">
                            <input type="text" className="form-control" placeholder="Start Year"
                                value={startYear} onChange={(e) => setStartYear(e.target.value)} />
                        </div>
                        <div className="col-md-2">
                            <input type="text" className="form-control" placeholder="End Year"
                                value={endYear} onChange={(e) => setEndYear(e.target.value)} />
                        </div>
                        <div className="col-md-1">
                            <input type="text" className="form-control" placeholder="Grade"
                                value={grade} onChange={(e) => setGrade(e.target.value)} />
                        </div>
                        <div className="col-md-1">
                            <button className="btn btn-outline-primary w-100"
                                onClick={handleAddEducation} disabled={addingEdu}>
                                {addingEdu ? "..." : "Add"}
                            </button>
                        </div>
                    </div>
                </div>

                
                <div className="card shadow-sm p-4 mb-4">
                    <h5 className="fw-bold mb-3">Experience</h5>

                    {!profile.experiences || profile.experiences.length === 0 ? (
                        <p className="text-muted small">No experience added yet.</p>
                    ) : (
                        profile.experiences.map(exp => (
                            <div key={exp.id} className="border rounded p-2 mb-2">
                                <strong>{exp.role}</strong> at {exp.companyName}
                                <span className="text-muted small ms-2">
                                    {exp.startDate} — {exp.endDate || "Present"}
                                </span>
                                {exp.description && (
                                    <p className="text-muted small mb-0 mt-1">{exp.description}</p>
                                )}
                            </div>
                        ))
                    )}

                    <hr />
                    <h6 className="fw-bold">Add Experience</h6>
                    <div className="row g-2">
                        <div className="col-md-3">
                            <input type="text" className="form-control" placeholder="Company name"
                                value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                        </div>
                        <div className="col-md-3">
                            <input type="text" className="form-control" placeholder="Role"
                                value={role} onChange={(e) => setRole(e.target.value)} />
                        </div>
                        <div className="col-md-2">
                            <input type="date" className="form-control"
                                value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div className="col-md-2">
                            <input type="date" className="form-control"
                                value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                        <div className="col-md-1">
                            <button className="btn btn-outline-primary w-100"
                                onClick={handleAddExperience} disabled={addingExp}>
                                {addingExp ? "..." : "Add"}
                            </button>
                        </div>
                        <div className="col-12">
                            <input type="text" className="form-control" placeholder="Description (optional)"
                                value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}