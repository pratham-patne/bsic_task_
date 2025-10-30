// models/employee.js
const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    designation: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ['Permanent', 'Contract', 'Intern'],
        default: 'Permanent'
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('Employee', EmployeeSchema);
