import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import CompanyNavbar from "../layout/CompanyNavbar";

export default function PostJob() {

  const [skillsList, setSkillsList] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customSkills, setCustomSkills] = useState([]);
  const [customInput, setCustomInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSkillObjects, setSelectedSkillObjects] = useState([]);

  const companyId = localStorage.getItem("companyId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchSkills() {
      try {
        if (!token) {
          console.error("Token missing");
          return;
        }

        const response = await fetch(
          "http://localhost:8080/api/v1/skill/all-skills",
          {
            headers: {
              "Authorization": `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          const errText = await response.text();
          console.error("Status:", response.status, "Body:", errText);
          throw new Error(`Failed to fetch skills: ${response.status}`);
        }

        const data = await response.json();
        setSkillsList(data.data);

      } catch (error) {
        console.error("Skill fetch error:", error);
      }
    }

    fetchSkills();
  }, [token]);

  const handleSkillCheckbox = (e) => {
    const value = e.target.value;
    if (value === "other") {
      setShowCustomInput(e.target.checked);
      return;
    }
    const skillId = parseInt(value);
    if (e.target.checked) {
      setSelectedSkills([...selectedSkills, skillId]);
    } else {
      setSelectedSkills(selectedSkills.filter(id => id !== skillId));
    }
  };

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

    const jobData = {
      title: e.target.title.value,
      description: e.target.description.value,
      location: e.target.location.value,
      jobType: e.target.jobType.value,
      salaryRange: e.target.salary.value,
      requiredExperience: parseInt(e.target.experience.value),
      workMode: e.target.workMode.value,
      status: e.target.status.value,
      skillIds: selectedSkills,
      newSkillNames: showCustomInput ? customSkills : []
    };

    try {
      const response = await fetch(
        `http://localhost:8080/api/v1/job/addJob/${companyId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(jobData)
        }
      );

      if (!response.ok) {
        const errText = await response.text();
        console.error("Post job error:", response.status, errText);
        throw new Error("Failed to post job");
      }

      toast.success("Job Posted Successfully");
      e.target.reset();
      setSelectedSkills([]);
      setSelectedSkillObjects([]);
      setCustomSkills([]);
      setShowCustomInput(false);

    } catch (error) {
      toast.error("Error posting job");
      console.error(error);
    }
  };

  return (
    <>
      <CompanyNavbar />
      <div className="container mt-5">

        <form onSubmit={handleSubmit} className="border rounded p-5 shadow">

          <h2 className="mb-4 text-center">Post a New Job</h2>

          <div className="mb-3">
            <label>Job Title</label>
            <input name="title" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Description</label>
            <textarea name="description" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Location</label>
            <input name="location" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Job Type</label>
            <select name="jobType" className="form-select" required>
              <option value="">Select Type</option>         
              <option value="FULL_TIME">Full-time</option>
              <option value="PART_TIME">Part-time</option>
              <option value="INTERNSHIP">Internship</option>
              <option value="CONTRACT">Contract</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Salary</label>
            <input name="salary" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Experience (years)</label>
            <input name="experience" type="number" min="0" className="form-control" required />
          </div>

          <div className="mb-3">
            <label>Work Mode</label>
            <select name="workMode" className="form-select" required>
              <option value="">Select Work Mode</option>    
              <option value="ONSITE">On-site</option>       
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select name="status" className="form-select" required>
              <option value="">Select Status</option>       
              <option value="OPEN">Open</option>
              <option value="CLOSED">Closed</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Required Skills</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search and select skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
              <div className="border rounded mt-1 p-2" style={{ maxHeight: "150px", overflowY: "auto" }}>
                {skillsList
                  .filter(skill =>
                    skill.skillName.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map(skill => (
                    <div
                      key={skill.id}
                      style={{ cursor: "pointer", padding: "4px 8px" }}
                      className="hover-bg"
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
                value="other"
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

          <div className="text-center">
            <button type="submit" className="btn btn-primary px-5">
              Post Job
            </button>
          </div>

        </form>
      </div>
    </>
  );
}