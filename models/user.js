const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: false },
    password: { 
        type: String,
        required: true,
        default:"no password"
        },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('users', itemSchema);