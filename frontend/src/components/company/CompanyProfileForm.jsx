import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function CompanyProfileForm() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        companyName: "",
        industry: "",
        website: "",
        location: "",
        companyDescription: ""
    });

    
    useEffect(() => {
        const companyId = localStorage.getItem("companyId");
        if (companyId) {
            navigate("/company");
        }
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        try {
            const response = await fetch(
                `http://localhost:8080/api/v1/company/addCompany/${userId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();
            if (!response.ok) throw new Error(data.message);

            localStorage.setItem("companyId", data.data.id); 
            toast.success("Company profile created!");
            navigate("/company");

        } catch (error) {
            toast.error("Error creating company profile");
            console.error(error);
        }
    };

    return (
        <div className="container mt-5">
            <form onSubmit={handleSubmit} className="border p-5 shadow rounded">

                <h3 className="text-center mb-4">Create Company Profile</h3>

                <div className="mb-3">
                    <label>Company Name</label>
                    <input
                        name="companyName"
                        className="form-control"
                        value={formData.companyName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Industry</label>
                    <input
                        name="industry"
                        className="form-control"
                        value={formData.industry}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Website</label>
                    <input
                        name="website"
                        className="form-control"
                        value={formData.website}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Location</label>
                    <input
                        name="location"
                        className="form-control"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Company Description</label>
                    <textarea
                        name="companyDescription"
                        className="form-control"
                        rows="4"
                        value={formData.companyDescription}
                        onChange={handleChange}
                    />
                </div>

                <div className="text-center">
                    <button className="btn btn-primary px-4">
                        Save Company Profile
                    </button>
                </div>

            </form>
        </div>
    );
}