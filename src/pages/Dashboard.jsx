import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";
import Charts from "./Charts";
import PageWrapper from "../components/PageWrapper";
import {
    FaSearch,
    FaUsers,
    FaUserCheck,
    FaUserTimes,
    FaWallet
} from "react-icons/fa";
import { useState, useEffect } from "react";

function Dashboard({ setIsLoggedIn }) {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <PageWrapper>
            <div className="dashboard-page">
                <Sidebar setIsLoggedIn={setIsLoggedIn} />

                <div className="dashboard-main">

                    {/* Top Navbar */}
                    <div className="top-navbar">
                        <div className="search-box">
                            <FaSearch />
                            <input type="text" placeholder="Search anything..." />
                        </div>

                        <div className="admin-profile">
                            <div className="admin-avatar">A</div>
                            <div>
                                <h3>Admin</h3>
                                <small>{time.toLocaleTimeString()}</small>
                            </div>
                        </div>
                    </div>

                    {/* Welcome Section */}
                    <div className="welcome-section">
                        <h1>Dashboard</h1>
                        <p>Welcome back, Admin! Here's what's happening today.</p>
                    </div>

                    {/* KPI Cards */}
                    <div className="cards">
                        <div className="card-box neon-blue">
                            <div className="card-icon">
                                <FaUsers />
                            </div>
                            <h3>Total Employees</h3>
                            <p>120</p>
                        </div>

                        <div className="card-box neon-green">
                            <div className="card-icon">
                                <FaUserCheck />
                            </div>
                            <h3>Present Today</h3>
                            <p>98</p>
                        </div>

                        <div className="card-box neon-red">
                            <div className="card-icon">
                                <FaUserTimes />
                            </div>
                            <h3>Absent Today</h3>
                            <p>22</p>
                        </div>

                        <div className="card-box neon-purple">
                            <div className="card-icon">
                                <FaWallet />
                            </div>
                            <h3>Total Payroll</h3>
                            <p>$48K</p>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <Charts />

                    {/* Bottom Section */}
                    <div className="bottom-grid">
                        <div className="attendance-box">
                            <h2>Attendance Overview</h2>
                            <h1>92%</h1>
                            <p>Average attendance this week</p>
                        </div>

                        <div className="activity-box">
                            <h2>Recent Activities</h2>
                            <ul>
                                <li>New employee added</li>
                                <li>Attendance marked</li>
                                <li>Payroll processed</li>
                                <li>Monthly report generated</li>
                            </ul>
                        </div>

                        <div className="actions-box">
                            <h2>Quick Actions</h2>
                            <button>Add Employee</button>
                            <button>Mark Attendance</button>
                            <button>Process Salary</button>
                            <button>Generate Report</button>
                        </div>
                    </div>

                </div>
            </div>
        </PageWrapper>
    );
}

export default Dashboard;