import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

import {
    FaTachometerAlt,
    FaUsers,
    FaUserPlus,
    FaChartBar,
    FaCalendarCheck,
    FaMoneyBillWave,
    FaSignOutAlt
} from "react-icons/fa";

function Sidebar({ setIsLoggedIn }) {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        setIsLoggedIn(false);
        navigate("/");
    };

    return (
        <motion.div
            className="sidebar"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
        >
            <h2>EMS Portal</h2>

            <ul>
                <li
                    className={location.pathname === "/dashboard" ? "active" : ""}
                    onClick={() => navigate("/dashboard")}
                >
                    <FaTachometerAlt /> Dashboard
                </li>

                <li
                    className={location.pathname === "/employees" ? "active" : ""}
                    onClick={() => navigate("/employees")}
                >
                    <FaUsers /> Employees
                </li>

                <li
                    className={location.pathname === "/add-employee" ? "active" : ""}
                    onClick={() => navigate("/add-employee")}
                >
                    <FaUserPlus /> Add Employee
                </li>

                <li
                    className={location.pathname === "/reports" ? "active" : ""}
                    onClick={() => navigate("/reports")}
                >
                    <FaChartBar /> Reports
                </li>

                <li
                    className={location.pathname === "/attendance" ? "active" : ""}
                    onClick={() => navigate("/attendance")}
                >
                    <FaCalendarCheck /> Attendance
                </li>

                <li
                    className={location.pathname === "/salary" ? "active" : ""}
                    onClick={() => navigate("/salary")}
                >
                    <FaMoneyBillWave /> Salary
                </li>

                <li onClick={handleLogout}>
                    <FaSignOutAlt /> Logout
                </li>
            </ul>
        </motion.div>
    );
}

export default Sidebar;