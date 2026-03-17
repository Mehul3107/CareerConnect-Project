import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        localStorage.clear(); 
        try {
            const response = await fetch("http://localhost:8080/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) throw new Error("Login failed");

            const data = await response.json();

            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            localStorage.setItem("userId", data.companyId);

            if (data.role === "JOB_SEEKER") {
                const profileRes = await fetch(
                    `http://localhost:8080/api/v1/profile/getByUser/${data.companyId}`,
                    { headers: { Authorization: `Bearer ${data.token}` } }
                );

                if (profileRes.ok) {
                    const profileData = await profileRes.json();
                    localStorage.setItem("profileId", profileData.data.id);
                    navigate("/jobseeker");
                } else {
                    navigate("/jobseeker/profile");
                }

            } else if (data.role === "COMPANY") {
                const companyRes = await fetch(
                    `http://localhost:8080/api/v1/company/getByUser/${data.companyId}`,
                    { headers: { Authorization: `Bearer ${data.token}` } }
                );

                if (companyRes.ok) {
                    const companyData = await companyRes.json();
                    localStorage.setItem("companyId", companyData.data.id);
                    navigate("/company");
                } else {
                    navigate("/company/profile");
                }
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Invalid email or password");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-body">

                            <h3 className="text-center mb-4">
                                <i className="bi bi-person-circle"></i> Login
                            </h3>

                            <form onSubmit={handleLogin}>

                                <input
                                    className="form-control mb-3"
                                    type="email"
                                    placeholder="Email"
                                    onChange={(e) => setEmail(e.target.value)}
                                />

                                <input
                                    className="form-control mb-3"
                                    type="password"
                                    placeholder="Password"
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <button className="btn btn-primary w-100">
                                    Login
                                </button>

                            </form>

                            <p className="mt-3 text-center">
                                New user?
                                <Link to="/register"> Register Here</Link>
                            </p>

                            

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;