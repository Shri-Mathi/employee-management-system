import Sidebar from "../components/Sidebar";
import "../styles/Reports.css";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function Reports({ setIsLoggedIn }) {
    const lineData = [
        { month: "Jan", value: 4000 },
        { month: "Feb", value: 3000 },
        { month: "Mar", value: 5000 },
        { month: "Apr", value: 4200 },
        { month: "May", value: 6000 },
        { month: "Jun", value: 5500 }
    ];

    const barData = [
        { dept: "IT", employees: 35 },
        { dept: "HR", employees: 20 },
        { dept: "Sales", employees: 30 },
        { dept: "Finance", employees: 15 }
    ];

    return (
        <div className="dashboard-page">
            <Sidebar setIsLoggedIn={setIsLoggedIn} />

            <div className="dashboard-main">
                <h1 className="report-title">Analytics Dashboard</h1>

                {/* Top KPI Cards */}
                <div className="report-cards">
                    <div className="report-card">
                        <h3>Total Employees</h3>
                        <h2>120</h2>
                    </div>

                    <div className="report-card">
                        <h3>Revenue</h3>
                        <h2>$48K</h2>
                    </div>

                    <div className="report-card">
                        <h3>Attendance</h3>
                        <h2>92%</h2>
                    </div>

                    <div className="report-card">
                        <h3>Growth</h3>
                        <h2>+18%</h2>
                    </div>
                </div>

                {/* Analytics Row */}
                <div className="analytics-row">
                    <div className="progress-card">
                        <h3>Attendance Rate</h3>
                        <div className="circle-progress">92%</div>
                    </div>

                    <div className="progress-card">
                        <h3>Retention</h3>
                        <div className="circle-progress">87%</div>
                    </div>

                    <div className="activity-card">
                        <h3>Recent Activities</h3>
                        <ul>
                            <li>✔ New employee added</li>
                            <li>✔ Salary updated</li>
                            <li>✔ Attendance marked</li>
                            <li>✔ Monthly report generated</li>
                        </ul>
                    </div>
                </div>

                {/* Charts */}
                <div className="charts-grid">
                    <div className="chart-card">
                        <h2>Revenue Growth</h2>

                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={lineData}>
                                <XAxis dataKey="month" stroke="#fff" />
                                <YAxis stroke="#fff" />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#00e5ff"
                                    strokeWidth={3}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-card">
                        <h2>Department Distribution</h2>

                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={barData}>
                                <XAxis dataKey="dept" stroke="#fff" />
                                <YAxis stroke="#fff" />
                                <Tooltip />
                                <Bar dataKey="employees" fill="#7c3aed" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;