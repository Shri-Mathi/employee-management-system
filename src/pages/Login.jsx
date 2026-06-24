import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login({ setIsLoggedIn }) {
    const navigate = useNavigate();

    const handleLogin = () => {
        setIsLoggedIn(true);
        navigate("/dashboard");
    };

    return (
        <div className="login-page">
            {/* Top Navbar */}
            <div className="login-navbar">
                <h2>EMS Portal</h2>
                <button onClick={() => navigate("/")}>Back to Home</button>
            </div>

            {/* Login Section */}
            <div className="login-wrapper">
                <div className="login-left">
                    <h1>
                        Manage. <br />
                        Empower. <br />
                        <span>Succeed.</span>
                    </h1>

                    <p>
                        A complete solution to manage your workforce efficiently
                        with real-time insights and analytics.
                    </p>
                </div>

                <div className="login-container">
                    <div className="login-card">
                        <h1>Welcome Back!</h1>
                        <p>Sign in to continue to EMS Portal</p>

                        <input type="email" placeholder="Email address" />
                        <input type="password" placeholder="Password" />

                        <button onClick={handleLogin}>Login</button>
                    </div>
                </div>
            </div>

            {/* Footer Stats */}
            <div className="login-footer">
                <div>
                    <h3>500+</h3>
                    <p>Employees Managed</p>
                </div>
                <div>
                    <h3>98%</h3>
                    <p>Satisfaction Rate</p>
                </div>
                <div>
                    <h3>24/7</h3>
                    <p>Support Available</p>
                </div>
                <div>
                    <h3>100%</h3>
                    <p>Secure & Reliable</p>
                </div>
            </div>
        </div>
    );
}

export default Login;