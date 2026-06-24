import Sidebar from "../components/Sidebar";
import "../styles/Attendance.css";

function Attendance({ setIsLoggedIn }) {
    const attendanceData = [
        { id: 101, name: "John", status: "Present" },
        { id: 102, name: "Alice", status: "Absent" },
        { id: 103, name: "David", status: "Present" }
    ];

    return (
        <div className="dashboard-page">
            <Sidebar setIsLoggedIn={setIsLoggedIn} />

            <div className="dashboard-main">
                <div className="attendance-container">
                    <h2>Attendance Management</h2>

                    <table className="attendance-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {attendanceData.map((emp) => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td>
                                        <span
                                            className={
                                                emp.status === "Present"
                                                    ? "present"
                                                    : "absent"
                                            }
                                        >
                                            {emp.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Attendance;