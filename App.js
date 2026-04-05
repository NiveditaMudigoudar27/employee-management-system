import React, { useState } from "react";
import "./App.css";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import EditEmployee from "./components/EditEmployee";

function App() {
  const [selected, setSelected] = useState(null);

  const refresh = () => window.location.reload();

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <AddEmployee refresh={refresh} />
      <EmployeeList onEdit={setSelected} />
      <EditEmployee selected={selected} refresh={refresh} />
    </div>
  );
}

export default App;