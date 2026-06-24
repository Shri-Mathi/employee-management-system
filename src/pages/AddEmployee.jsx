import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/AddEmployee.css";

function AddEmployee({ setIsLoggedIn, employees, setEmployees }) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        employeeId: "",
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "",
        gender: "",
        status: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newEmployee = {
            id: Number(formData.employeeId),
            name: formData.name,
            department: formData.department,
            role: formData.role,
            status: formData.status
        };

        setEmployees([...employees, newEmployee]);

        alert("Employee Added Successfully!");

        setFormData({
            employeeId: "",
            name: "",
            email: "",
            phone: "",
            department: "",
            role: "",
            gender: "",
            status: ""
        });

        navigate("/employees");
    };

    return (
        <div className="dashboard-page">
            <Sidebar setIsLoggedIn={setIsLoggedIn} />

            <div className="dashboard-main">
                <div className="form-container">
                    <h2>Add Employee</h2>

                    <form className="employee-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="employeeId"
                            placeholder="Employee ID"
                            value={formData.employeeId}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                        />

                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Department</option>
                            <option value="IT">IT</option>
                            <option value="HR">HR</option>
                            <option value="Finance">Finance</option>
                            <option value="Sales">Sales</option>
                        </select>

                        <input
                            type="text"
                            name="role"
                            placeholder="Role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                        />

                        <div className="radio-group">
                            <label>Gender:</label>

                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === "Male"}
                                onChange={handleChange}
                            />
                            Male

                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === "Female"}
                                onChange={handleChange}
                            />
                            Female
                        </div>

                        <div className="radio-group">
                            <label>Status:</label>

                            <input
                                type="radio"
                                name="status"
                                value="Active"
                                checked={formData.status === "Active"}
                                onChange={handleChange}
                            />
                            Active

                            <input
                                type="radio"
                                name="status"
                                value="Inactive"
                                checked={formData.status === "Inactive"}
                                onChange={handleChange}
                            />
                            Inactive
                        </div>

                        <button type="submit">Add Employee</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AddEmployee;