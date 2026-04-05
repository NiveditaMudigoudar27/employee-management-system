import React from "react";

function EmployeeCard({ emp }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{emp.name}</h3>
      <p>Email: {emp.email}</p>
      <p>Department: {emp.department}</p>
      <p>Salary: {emp.salary}</p>
    </div>
  );
}

export default EmployeeCard;