import Sidebar from "../components/Sidebar";
import "../styles/Salary.css";

function Salary({ setIsLoggedIn }) {
    const salaryData = [
        { id: 101, name: "John", salary: "$5000" },
        { id: 102, name: "Alice", salary: "$6200" },
        { id: 103, name: "David", salary: "$4500" }
    ];

    return (
        <div className="dashboard-page">
            <Sidebar setIsLoggedIn={setIsLoggedIn} />

            <div className="dashboard-main">
                <div className="salary-container">
                    <h2>Salary Management</h2>

                    <table className="salary-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Salary</th>
                            </tr>
                        </thead>

                        <tbody>
                            {salaryData.map((emp) => (
                                <tr key={emp.id}>
                                    <td>{emp.id}</td>
                                    <td>{emp.name}</td>
                                    <td className="salary-amount">{emp.salary}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Salary;