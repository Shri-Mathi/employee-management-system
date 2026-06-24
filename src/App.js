import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy, useState } from "react";
import Loading from "./components/Loading";
import ProtectedRoute from "./components/ProtectedRoute";

const Login = lazy(() => import("./pages/Login"));
const Home = lazy(() => import("./pages/Home"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Employees = lazy(() => import("./pages/Employees"));
const AddEmployee = lazy(() => import("./pages/AddEmployee"));
const Attendance = lazy(() => import("./pages/Attendance"));
const Salary = lazy(() => import("./pages/Salary"));
const Reports = lazy(() => import("./pages/Reports"));
const Feedback = lazy(() => import("./pages/Feedback"));

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [employees, setEmployees] = useState([
    { id: 101, name: "John", department: "IT", role: "Developer", status: "Active" },
    { id: 102, name: "Alice", department: "HR", role: "Manager", status: "Active" },
    { id: 103, name: "David", department: "Sales", role: "Executive", status: "Inactive" }
  ]);

  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Dashboard
                  setIsLoggedIn={setIsLoggedIn}
                  employees={employees}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employees"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Employees
                  setIsLoggedIn={setIsLoggedIn}
                  employees={employees}
                  setEmployees={setEmployees}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-employee"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <AddEmployee
                  setIsLoggedIn={setIsLoggedIn}
                  employees={employees}
                  setEmployees={setEmployees}
                />
              </ProtectedRoute>
            }
          />

          <Route
            path="/attendance"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Attendance setIsLoggedIn={setIsLoggedIn} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/salary"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Salary setIsLoggedIn={setIsLoggedIn} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/reports"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Reports setIsLoggedIn={setIsLoggedIn} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/feedback"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Feedback />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;