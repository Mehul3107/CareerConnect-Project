import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../layout/Navbar";

export default function ViewDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  const token = localStorage.getItem("token");
  const profileId = localStorage.getItem("profileId");

  useEffect(() => {
    async function fetchJobDetails() {
      try {
        const response = await fetch(
          `http://localhost:8080/api/v1/job/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (!response.ok) throw new Error("Failed to fetch job");
        const result = await response.json();
        setJob(result.data);
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    }
    fetchJobDetails();
  }, [id]);

  const handleApply = async () => {
    if (!profileId) {
      toast.error("Profile not found. Please complete your profile first.");
      return;
    }

    setApplying(true);
    try {
      const response = await fetch(
        `http://localhost:8080/api/v1/jobApplication/addApplication/${id}/${profileId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({}) 
        }
      );

      if (response.status === 409) {
        toast.warning("You have already applied for this job!");
        setApplied(true);
        return;
      }

      if (!response.ok) throw new Error("Failed to apply");

      toast.success("Application submitted successfully! 🎉");
      setApplied(true);

    } catch (error) {
      toast.error("Error submitting application");
      console.error(error);
    } finally {
      setApplying(false);
    }
  };

  if (!job) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-2">Loading Job Details...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div className="card shadow-lg p-4">

          <h2 className="text-primary">{job.title}</h2>

          <hr />
          <h5>Company Information</h5>
          <p><strong>Name:</strong> {job.company.companyName}</p>
          <p><strong>Industry:</strong> {job.company.industry}</p>
          <p><strong>Location:</strong> {job.company.location}</p>
          <p><strong>Website:</strong> {job.company.website}</p>

          <hr />
          <h5>Job Details</h5>
          <p><strong>Description:</strong> {job.description}</p>
          <p><strong>Job Type:</strong> {job.jobType?.replace("_", " ")}</p>
          <p><strong>Work Mode:</strong> {job.workMode}</p>
          <p><strong>Experience Required:</strong> {job.requiredExperience} year(s)</p>
          <p><strong>Salary:</strong> {job.salaryRange}</p>
          <p><strong>Location:</strong> {job.location}</p>

          <h6 className="mt-3">Required Skills:</h6>
          <div>
            {job.requiredSkill?.map((skill) => (
              <span key={skill.id} className="badge bg-secondary me-1 mb-1">
                {skill.skillName}
              </span>
            ))}
          </div>

          
          <button
            className={`btn mt-4 ${applied ? "btn-success" : "btn-primary"}`}
            onClick={handleApply}
            disabled={applying || applied}
          >
            {applied ? "Applied" : applying ? "Applying..." : "Apply Now"}
          </button>

        </div>
      </div>
    </>
  );
}