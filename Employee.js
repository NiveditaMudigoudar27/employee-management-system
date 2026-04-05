const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  empId: String,
  name: String,
  email: String,
  phone: String,
  department: String,
  designation: String,
  salary: Number,
  joiningDate: Date
});

module.exports = mongoose.model("Employee", employeeSchema);