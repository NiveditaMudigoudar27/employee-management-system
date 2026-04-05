import React, { useState } from "react";
import { addEmployee } from "../services/api";

function AddEmployee({ refresh }) {
  const [form, setForm] = useState({
    empId: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Required validation
    if (!form.empId || !form.name || !form.email) {
      alert("Required fields missing");
      return;
    }

    // Email validation
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      alert("Invalid email");
      return;
    }

    // Salary validation
    if (isNaN(form.salary)) {
      alert("Salary must be numeric");
      return;
    }

    await addEmployee(form);
    alert("Employee Added");

    setForm({
      empId: "",
      name: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: "",
      joiningDate: ""
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>

      <input name="empId" placeholder="Employee ID" value={form.empId} onChange={handleChange} /><br/>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br/>
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} /><br/>
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} /><br/>
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} /><br/>
      <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} /><br/>
      <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} /><br/>
      <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} /><br/>

      <button type="submit">Add</button>
    </form>
  );
}

export default AddEmployee;