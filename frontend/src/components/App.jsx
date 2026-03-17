import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "../components/auth/Login";
import RegisterRole from "../components/auth/RegisterRole";
import RegisterJobSeeker from "../components/auth/RegisterJobSeeker";
import RegisterCompany from "../components/auth/RegisterCompany";
import JobSeekerDashboard from "../components/dashboard/JobSeekerDashboard";
import CompanyDashboard from "../components/dashboard/CompanyDashboard";
import CompanyProfileForm from "./company/CompanyProfileForm";
import PostJob from "./company/PostJob";
import MyJobs from "./company/MyJobs";
import ApplicantsList from "./company/ApplicantsList";
import JobSeekerProfileForm from "./jobseeker/JobSeekerProfileForm";
import ViewDetails from "./jobseeker/ViewDetails";
import MyApplications from "./jobseeker/MyApplications";
import MyProfile from "./jobseeker/MyProfile";
import ApplicantProfile from "./company/ApplicantProfile";
import CompanyProfileView from "./company/CompanyProfileView";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<RegisterRole />} />
        <Route path="/register/jobseeker" element={<RegisterJobSeeker />} />
        <Route path="/register/company" element={<RegisterCompany />} />


        <Route path="/jobseeker" element={<JobSeekerDashboard />} />
        <Route path="/jobseeker/profile" element={<JobSeekerProfileForm />} />
        <Route path="/jobseeker/job/:id" element={<ViewDetails />} />
        <Route path="/jobseeker/my-applications" element={<MyApplications />} />
        <Route path="/jobseeker/my-profile" element={<MyProfile />} />
        

        <Route path="/company" element={<CompanyDashboard />} />
        <Route
          path="/company/profile"
          element={<CompanyProfileForm />}
        />

        <Route
          path="/company/post-job"
          element={<PostJob />}
        />

        <Route
          path="/company/my-jobs"
          element={<MyJobs />}
        />

        <Route
          path="/company/applicants/:jobId"
          element={<ApplicantsList />}
        />

        <Route
          path="/company/applicant-profile/:profileId"
          element={<ApplicantProfile />}
        />
        <Route
          path="/company/my-profile"
          element={<CompanyProfileView />}
        />

      </Routes>


    </BrowserRouter>

  )

}

export default App;