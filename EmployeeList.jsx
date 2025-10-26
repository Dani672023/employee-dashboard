import { useEffect, useState } from "react";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]); // store data
  const [loading, setLoading] = useState(true);   // show "Loading" before data comes

  useEffect(() => {
    // get data from API
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="container py-4"><h3>Loading...</h3></div>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3 text-center">Employee Dashboard</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
