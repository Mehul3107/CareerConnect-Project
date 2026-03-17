import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function RegisterJobSeeker() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [sending, setSending] = useState(false);
    const [verifying, setVerifying] = useState(false);

    
    const handleSendOtp = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !phone) {
            toast.error("Please fill all fields first");
            return;
        }

        setSending(true);
        try {
            const res = await fetch(
                `http://localhost:8080/auth/otp/send?email=${email}`,
                { method: "POST" }
            );
            if (!res.ok) throw new Error("Failed to send OTP");
            toast.success(`OTP sent to ${email}`);
            setOtpSent(true);
        } catch (error) {
            toast.error("Error sending OTP");
            console.error(error);
        } finally {
            setSending(false);
        }
    };

    
    const handleVerifyAndRegister = async () => {
        if (!otp.trim()) {
            toast.error("Please enter OTP");
            return;
        }

        setVerifying(true);
        try {
            
            const otpRes = await fetch(
                `http://localhost:8080/auth/otp/verify?email=${email}&otp=${otp}`,
                { method: "POST" }
            );
            if (!otpRes.ok) throw new Error("Invalid OTP");

            
            const registerRes = await fetch("http://localhost:8080/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, phone, role: "JOB_SEEKER" })
            });

            if (!registerRes.ok) throw new Error("Registration failed");

            toast.success("Registered successfully! Please login.");
            navigate("/");

        } catch (error) {
            toast.error(error.message || "Something went wrong");
            console.error(error);
        } finally {
            setVerifying(false);
        }
    };

    
    const handleResendOtp = async () => {
        setSending(true);
        try {
            const res = await fetch(
                `http://localhost:8080/auth/otp/send?email=${email}`,
                { method: "POST" }
            );
            if (!res.ok) throw new Error("Failed to resend OTP");
            toast.success(`OTP resent to ${email}`);
        } catch (error) {
            toast.error("Error resending OTP");
        } finally {
            setSending(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">

                        <h3 className="text-center mb-4">
                            <i className="bi bi-person-plus"></i> Job Seeker Registration
                        </h3>

                        
                        <input
                            className="form-control mb-3"
                            placeholder="Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={otpSent}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={otpSent}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            disabled={otpSent}
                        />

                        <input
                            className="form-control mb-3"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={otpSent}
                        />

                        {!otpSent ? (
                            
                            <button
                                className="btn btn-primary w-100"
                                onClick={handleSendOtp}
                                disabled={sending}
                            >
                                {sending ? "Sending OTP..." : "Send OTP"}
                            </button>
                        ) : (
                            
                            <div>
                                <p className="text-muted small text-center">
                                    OTP sent to <strong>{email}</strong>
                                </p>

                                <input
                                    className="form-control mb-3 text-center fs-5"
                                    placeholder="Enter 6-digit OTP"
                                    maxLength={6}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                />

                                <button
                                    className="btn btn-success w-100 mb-2"
                                    onClick={handleVerifyAndRegister}
                                    disabled={verifying}
                                >
                                    {verifying ? "Verifying..." : "Verify & Register"}
                                </button>

                                <button
                                    className="btn btn-outline-secondary w-100 mb-2"
                                    onClick={handleResendOtp}
                                    disabled={sending}
                                >
                                    {sending ? "Resending..." : "Resend OTP"}
                                </button>

                                <button
                                    className="btn btn-link w-100 text-decoration-none"
                                    onClick={() => {
                                        setOtpSent(false);
                                        setOtp("");
                                    }}
                                >
                                    ← Edit Details
                                </button>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default RegisterJobSeeker;