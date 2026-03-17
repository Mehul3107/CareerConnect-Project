import CompanyNavbar from "./CompanyNavbar";
import JobSeekerNavbar from "./JobSeekerNavbar";


const Navbar = () => {

    const role = localStorage.getItem("role");

    if (!role) return null;

    if (role === "COMPANY") {
        return <CompanyNavbar />;
    }

    if (role === "JOB_SEEKER") {
        return <JobSeekerNavbar />;
    }

    return null;
};

export default Navbar;