import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./EmployeeList.jsx";
import EmployeeForm from "./EmployeeForm.jsx";

function Home() {
  return <EmployeeList />;
}

export default function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3">
        <Link className="navbar-brand text-white" to="/">Employee Dashboard</Link>
        <div className="navbar-nav flex-row gap-3">
          <Link className="nav-link text-white" to="/">Home</Link>
          <Link className="nav-link text-white" to="/add-employee">Employee Form</Link>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-employee" element={<EmployeeForm />} />
      </Routes>
    </Router>
  );
}
