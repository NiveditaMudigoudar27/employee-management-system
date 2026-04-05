import React, { useState, useEffect } from "react";
import { updateEmployee } from "../services/api";

function EditEmployee({ selected, refresh }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    setForm(selected);
  }, [selected]);

  if (!form) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateEmployee(form._id, form);
    alert("Updated Successfully");
    refresh();
  };

  return (
    <form onSubmit={handleUpdate}>
      <h2>Edit Employee</h2>

      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <input name="salary" value={form.salary} onChange={handleChange} />

      <button>Update</button>
    </form>
  );
}

export default EditEmployee;