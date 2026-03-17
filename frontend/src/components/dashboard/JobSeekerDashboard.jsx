import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobSeekerNavbar from "../layout/JobSeekerNavbar";

function JobSeekerDashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [jobs, setJobs] = useState(null);
    const [titleSearch, setTitleSearch] = useState("");
    const [skillSearch, setSkillSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("latest");

    useEffect(() => {
        async function checkProfileAndFetchJobs() {
            try {
                
                const profileId = localStorage.getItem("profileId");
                if (!profileId) {
                    navigate("/jobseeker/profile");
                    return;
                }

                
                const jobsRes = await fetch(
                    `http://localhost:8080/api/v1/job/open`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                if (jobsRes.status === 404) {
                    setJobs([]);
                    return;
                }

                if (!jobsRes.ok) throw new Error("Failed to fetch jobs");

                const data = await jobsRes.json();
                setJobs(data.data);

            } catch (error) {
                console.error("Error:", error);
                setJobs([]);
            }
        }

        checkProfileAndFetchJobs();
    }, []);

    const filteredJobs = jobs
        ?.filter(job => {
            const matchesTitle = job.title
                .toLowerCase()
                .includes(titleSearch.toLowerCase());

            const matchesSkill = skillSearch.trim() === "" ||
                job.requiredSkill?.some(skill =>
                    skill.skillName.toLowerCase().includes(skillSearch.toLowerCase())
                );

            return matchesTitle && matchesSkill;
        })
        .sort((a, b) => {
            const dateA = new Date(a.datePosted);
            const dateB = new Date(b.datePosted);
            return sortOrder === "latest" ? dateB - dateA : dateA - dateB;
        });

    if (jobs === null) {
        return (
            <>
                <JobSeekerNavbar />
                <div className="container mt-5 text-center">
                    <div className="spinner-border text-primary" role="status" />
                    <p className="mt-2">Loading jobs...</p>
                </div>
            </>
        );
    }

    return (
        <div>
            <JobSeekerNavbar />
            <div className="container mt-4">

                <h2 className="mb-4">
                    <i className="bi bi-briefcase"></i> Open Jobs
                </h2>

                {/* Search & Filter */}
                <div className="row mb-4 g-2">
                    <div className="col-md-4">
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by job title..."
                                value={titleSearch}
                                onChange={(e) => setTitleSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="col-md-5">
                        <div className="input-group">
                            <span className="input-group-text">
                                <i className="bi bi-tools"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by skill (e.g. React, Java)..."
                                value={skillSearch}
                                onChange={(e) => setSkillSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="col-md-3">
                        <select
                            className="form-select"
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="latest">Latest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>
                    </div>

                    {(titleSearch || skillSearch) && (
                        <div className="col-12">
                            <button
                                className="btn btn-sm btn-outline-secondary"
                                onClick={() => {
                                    setTitleSearch("");
                                    setSkillSearch("");
                                }}
                            >
                                <i className="bi bi-x-circle"></i> Clear Filters
                            </button>
                            <span className="ms-2 text-muted small">
                                {filteredJobs.length} result{filteredJobs.length !== 1 ? "s" : ""} found
                            </span>
                        </div>
                    )}
                </div>

                {filteredJobs.length === 0 ? (
                    <div className="text-center mt-5">
                        <i className="bi bi-inbox fs-1 text-muted"></i>
                        <p className="mt-2 text-muted">
                            {titleSearch || skillSearch
                                ? "No jobs match your search."
                                : "No open jobs available right now."}
                        </p>
                    </div>
                ) : (
                    <div className="row">
                        {filteredJobs.map((job) => (
                            <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
                                <div className="card h-100 shadow-sm">
                                    <div className="card-body d-flex flex-column">

                                        <h5 className="card-title text-primary fw-bold">
                                            {job.title}
                                        </h5>

                                        <p className="text-muted small mb-1">
                                            <i className="bi bi-building"></i> {job.company?.companyName}
                                        </p>

                                        <p className="text-muted small mb-1">
                                            <i className="bi bi-geo-alt"></i> {job.location}
                                        </p>

                                        <p className="text-muted small mb-1">
                                            <i className="bi bi-clock"></i> {job.jobType?.replace("_", " ")}
                                        </p>

                                        <p className="text-muted small mb-1">
                                            <i className="bi bi-laptop"></i> {job.workMode}
                                        </p>

                                        <p className="text-muted small mb-2">
                                            <i className="bi bi-cash"></i> {job.salaryRange}
                                        </p>

                                        <div className="mt-2">
                                            {job.requiredSkill?.slice(0, 3).map(skill => (
                                                <span
                                                    key={skill.id}
                                                    className={`badge me-1 mb-1 ${
                                                        skillSearch &&
                                                        skill.skillName.toLowerCase().includes(skillSearch.toLowerCase())
                                                            ? "bg-primary"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {skill.skillName}
                                                </span>
                                            ))}
                                            {job.requiredSkill?.length > 3 && (
                                                <span
                                                    className="badge bg-light text-dark border me-1 mb-1"
                                                    title={job.requiredSkill.slice(3).map(s => s.skillName).join(", ")}
                                                    style={{ cursor: "pointer" }}
                                                >
                                                    +{job.requiredSkill.length - 3} more
                                                </span>
                                            )}
                                        </div>

                                        <button
                                            className="btn btn-primary mt-3"
                                            onClick={() => navigate(`/jobseeker/job/${job.id}`)}
                                        >
                                            View Details
                                        </button>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default JobSeekerDashboard;