import { useNavigate } from "react-router-dom";

function RegisterRole() {

    const navigate = useNavigate();

    return (

        <div className="container mt-5 text-center">

            <h2 className="mb-4">Register As</h2>

            <button
                className="btn btn-success m-3"
                onClick={() => navigate("/register/jobseeker")}
            >

                <i className="bi bi-person"></i> Job Seeker

            </button>

            <button
                className="btn btn-dark m-3"
                onClick={() => navigate("/register/company")}
            >

                <i className="bi bi-building"></i> Company

            </button>

        </div>

    )

}

export default RegisterRole;