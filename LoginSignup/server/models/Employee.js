const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

// Use exact collection name to avoid case issues
const Employeemodel = mongoose.model('Employee', EmployeeSchema, 'Employee');

module.exports = Employeemodel;
