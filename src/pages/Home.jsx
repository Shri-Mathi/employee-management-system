import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
    
            <header className="home-header">
                <h2 className="logo">EMS Portal</h2>

                <nav>
                    <ul>
                        <li>Home</li>
                        <li>About</li>
                        <li>Services</li>
                        <li>Contact</li>
                    </ul>
                </nav>

                <button className="login-btn" onClick={() => navigate("/login")}>
                    Login
                </button>
            </header>

          
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Employee Management Portal</h1>
                    <p>
                        Smart workforce management with modern technology,
                        real-time analytics, and seamless employee operations.
                    </p>

                    <div className="hero-buttons">
                        <button onClick={() => navigate("/login")}>
                            Get Started
                        </button>
                        <button className="secondary-btn">Learn More</button>
                    </div>
                </div>
            </section>

            <footer className="home-footer">
                <p>© 2026 EMS Portal | Smart Employee Management System</p>
            </footer>
        </div>
    );
}

export default Home;