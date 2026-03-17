import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import CompanyNavbar from "../layout/CompanyNavbar";

export default function CompanyProfileView() {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const companyId = localStorage.getItem("companyId");

    const [company, setCompany] = useState(null);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchCompany();
    }, []);

    async function fetchCompany() {
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/company/getById/${companyId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!res.ok) throw new Error("Failed to fetch company");
            const data = await res.json();
            setCompany(data.data);
            setFormData(data.data);
        } catch (error) {
            console.error("Error:", error);
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch(
                `http://localhost:8080/api/v1/company/update/${companyId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );
            if (!res.ok) throw new Error("Failed to update company");
            toast.success("Company profile updated!");
            setEditing(false);
            fetchCompany();
        } catch (error) {
            toast.error("Error updating company profile");
        } finally {
            setSaving(false);
        }
    };

    if (!company) {
        return (
            <>
                <CompanyNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading company profile...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <CompanyNavbar />
            <div className="container mt-4 mb-5">

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2><i className="bi bi-building"></i> Company Profile</h2>
                    {!editing && (
                        <button
                            className="btn btn-outline-primary"
                            onClick={() => setEditing(true)}
                        >
                            <i className="bi bi-pencil"></i> Edit Profile
                        </button>
                    )}
                </div>

                <div className="card shadow-sm p-4">

                    {!editing ? (
                        
                        <div>
                            <p><strong>Company Name:</strong> {company.companyName}</p>
                            <p><strong>Industry:</strong> {company.industry}</p>
                            <p><strong>Location:</strong> {company.location}</p>
                            <p><strong>Website:</strong>{" "}
                                <a href={company.website} target="_blank" rel="noreferrer">
                                    {company.website}
                                </a>
                            </p>
                            <p><strong>Description:</strong> {company.companyDescription}</p>
                        </div>
                    ) : (
                        
                        <div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Company Name</label>
                                <input
                                    name="companyName"
                                    className="form-control"
                                    value={formData.companyName || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Industry</label>
                                <input
                                    name="industry"
                                    className="form-control"
                                    value={formData.industry || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Location</label>
                                <input
                                    name="location"
                                    className="form-control"
                                    value={formData.location || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Website</label>
                                <input
                                    name="website"
                                    className="form-control"
                                    value={formData.website || ""}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Description</label>
                                <textarea
                                    name="companyDescription"
                                    className="form-control"
                                    rows="4"
                                    value={formData.companyDescription || ""}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="d-flex gap-2">
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSave}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                                <button
                                    className="btn btn-outline-secondary"
                                    onClick={() => {
                                        setEditing(false);
                                        setFormData(company);
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}