import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaSearch } from "react-icons/fa";
import "../styles/Dashboard.css";
import "../styles/Employees.css";

function Employees({ setIsLoggedIn, employees, setEmployees }) {
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);

    const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(search.toLowerCase())
    );

    const deleteEmployee = () => {
        setEmployees(
            employees.filter((emp) => emp.id !== selectedEmployee.id)
        );
        setShowModal(false);
    };

    return (
        <div className="dashboard-page">
            <Sidebar setIsLoggedIn={setIsLoggedIn} />

            <div className="dashboard-main">
                {/* Top Navbar */}
                <div className="top-navbar">
                    <div className="search-box">
                        <FaSearch />
                        <input
                            type="text"
                            placeholder="Search Employee..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="profile">Admin</div>
                </div>

                {/* Employee Table */}
                <div className="employee-table-section">
                    <h2>Employee List</h2>

                    <table className="employee-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEmployees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.name}</td>
                                    <td>{employee.department}</td>
                                    <td>{employee.role}</td>
                                    <td>{employee.status}</td>

                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="edit-btn"
                                                onClick={() => {
                                                    setSelectedEmployee(employee);
                                                    setShowEditModal(true);
                                                }}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => {
                                                    setSelectedEmployee(employee);
                                                    setShowModal(true);
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Delete Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Delete Confirmation</h3>
                        <p>Are you sure you want to delete this employee?</p>

                        <div className="modal-buttons">
                            <button onClick={() => setShowModal(false)}>
                                Cancel
                            </button>

                            <button
                                className="confirm-btn"
                                onClick={deleteEmployee}
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && selectedEmployee && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Edit Employee</h3>

                        <input
                            type="text"
                            value={selectedEmployee.name}
                            onChange={(e) =>
                                setSelectedEmployee({
                                    ...selectedEmployee,
                                    name: e.target.value,
                                })
                            }
                        />

                        <input
                            type="text"
                            value={selectedEmployee.role}
                            onChange={(e) =>
                                setSelectedEmployee({
                                    ...selectedEmployee,
                                    role: e.target.value,
                                })
                            }
                        />

                        <div className="modal-buttons">
                            <button onClick={() => setShowEditModal(false)}>
                                Cancel
                            </button>

                            <button
                                className="confirm-btn"
                                onClick={() => {
                                    setEmployees(
                                        employees.map((emp) =>
                                            emp.id === selectedEmployee.id
                                                ? selectedEmployee
                                                : emp
                                        )
                                    );
                                    setShowEditModal(false);
                                }}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Employees;