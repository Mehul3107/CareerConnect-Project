import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function JobSeekerProfileForm() {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    const [skillsList, setSkillsList] = useState([]);
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [selectedSkillObjects, setSelectedSkillObjects] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [customSkills, setCustomSkills] = useState([]);
    const [customInput, setCustomInput] = useState("");
    const [preferredJobType, setPreferredJobType] = useState("");
    const [linkedinProfile, setLinkedinProfile] = useState("");
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchSkills() {
            try {
                const response = await fetch(
                    "http://localhost:8080/api/v1/skill/all-skills",
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                if (!response.ok) throw new Error("Failed to fetch skills");
                const data = await response.json();
                setSkillsList(data.data);
            } catch (error) {
                console.error("Skill fetch error:", error);
            }
        }
        fetchSkills();
    }, [token]);

    const handleSkillSelect = (skill) => {
        if (selectedSkillObjects.some(s => s.id === skill.id)) return;
        setSelectedSkillObjects([...selectedSkillObjects, skill]);
        setSelectedSkills([...selectedSkills, skill.id]);
        setSearchTerm("");
    };

    const removeSkill = (id) => {
        setSelectedSkillObjects(selectedSkillObjects.filter(s => s.id !== id));
        setSelectedSkills(selectedSkills.filter(skillId => skillId !== id));
    };

    const handleSkillCheckbox = (e) => {
        setShowCustomInput(e.target.checked);
    };

    const addCustomSkill = () => {
        if (!customInput.trim()) return;
        if (customSkills.includes(customInput.trim())) return;
        setCustomSkills([...customSkills, customInput.trim()]);
        setCustomInput("");
    };

    const removeCustomSkill = (skill) => {
        setCustomSkills(customSkills.filter(s => s !== skill));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selectedSkills.length === 0 && customSkills.length === 0) {
            toast.error("Please select at least one skill");
            return;
        }

        if (!resumeFile) {
            toast.error("Please upload your resume");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("preferredJobType", preferredJobType);
            formData.append("linkedinProfile", linkedinProfile);
            selectedSkills.forEach(id => formData.append("skillIds", id));
            formData.append("resumeFile", resumeFile);

            
            if (showCustomInput && customSkills.length > 0) {
                customSkills.forEach(name => formData.append("newSkillNames", name));
            }

            const response = await fetch(
                `http://localhost:8080/api/v1/profile/create/${userId}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            if (!response.ok) {
                const errText = await response.text();
                console.error("Profile error:", response.status, errText);
                throw new Error("Failed to create profile");
            }

            const data = await response.json();
            localStorage.setItem("profileId", data.data.id);

            toast.success("Profile created successfully!");
            navigate("/jobseeker");

        } catch (error) {
            toast.error("Error creating profile");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <form onSubmit={handleSubmit} className="border rounded p-5 shadow">

                <h3 className="text-center mb-4">
                    <i className="bi bi-person-circle"></i> Create Your Profile
                </h3>

                <div className="mb-3">
                    <label>Preferred Job Type</label>
                    <select
                        className="form-select"
                        value={preferredJobType}
                        onChange={(e) => setPreferredJobType(e.target.value)}
                        required
                    >
                        <option value="">Select Job Type</option>
                        <option value="FULL_TIME">Full-time</option>
                        <option value="PART_TIME">Part-time</option>
                        <option value="INTERNSHIP">Internship</option>
                        <option value="CONTRACT">Contract</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label>LinkedIn Profile URL</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="https://linkedin.com/in/yourname"
                        value={linkedinProfile}
                        onChange={(e) => setLinkedinProfile(e.target.value)}
                    />
                </div>

               
                <div className="mb-3">
                    <label className="form-label">Skills</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search and select skills..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    {searchTerm && (
                        <div className="border rounded mt-1 p-2"
                            style={{ maxHeight: "150px", overflowY: "auto" }}>
                            {skillsList
                                .filter(skill =>
                                    skill.skillName.toLowerCase().includes(searchTerm.toLowerCase())
                                )
                                .map(skill => (
                                    <div
                                        key={skill.id}
                                        style={{ cursor: "pointer", padding: "4px 8px" }}
                                        onClick={() => handleSkillSelect(skill)}
                                    >
                                        {skill.skillName}
                                    </div>
                                ))}
                        </div>
                    )}

                    <div className="mt-2">
                        {selectedSkillObjects.map(skill => (
                            <span
                                key={skill.id}
                                className="badge bg-primary me-2 mb-2"
                                style={{ cursor: "pointer" }}
                                onClick={() => removeSkill(skill.id)}
                            >
                                {skill.skillName} ×
                            </span>
                        ))}
                    </div>

                    
                    <div className="form-check mt-2">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            checked={showCustomInput}
                            onChange={handleSkillCheckbox}
                        />
                        <label className="form-check-label">
                            Other (add a new skill)
                        </label>
                    </div>
                </div>

                
                {showCustomInput && (
                    <div className="mb-3">
                        <label>Add New Skill</label>
                        <div className="d-flex gap-2">
                            <input
                                type="text"
                                className="form-control"
                                value={customInput}
                                onChange={(e) => setCustomInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSkill())}
                            />
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={addCustomSkill}
                            >
                                Add
                            </button>
                        </div>

                        <div className="mt-2">
                            {customSkills.map(skill => (
                                <span
                                    key={skill}
                                    className="badge bg-success me-2 mb-2"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => removeCustomSkill(skill)}
                                >
                                    {skill} ×
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mb-3">
                    <label>Upload Resume (PDF)</label>
                    <input
                        type="file"
                        className="form-control"
                        accept=".pdf"
                        onChange={(e) => setResumeFile(e.target.files[0])}
                        required
                    />
                    {resumeFile && (
                        <small className="text-success mt-1 d-block">
                            {resumeFile.name} selected
                        </small>
                    )}
                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        className="btn btn-primary px-5"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Save Profile"}
                    </button>
                </div>

            </form>
        </div>
    );
}