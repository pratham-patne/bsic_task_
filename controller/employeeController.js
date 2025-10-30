const Employee = require('../models/emp');

// Create new employee
exports.createEmployee = async (req, res) => {
    try {
        const employee = new Employee(req.body);
        const savedEmployee = await employee.save();
        res.status(201).json({
            success: true,
            data: savedEmployee
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


exports.createMultipleEmployees = async (req, res) => {
    try {
        const employees = req.body; // Expecting an array of employee objects

        if (!Array.isArray(employees) || employees.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Request body must be a non-empty array of employees"
            });
        }

        // Insert multiple employees at once
        const savedEmployees = await Employee.insertMany(employees);

        res.status(201).json({
            success: true,
            count: savedEmployees.length,
            data: savedEmployees
        });
    } catch (error) {
        console.error("Error creating employees:", error);
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};




// Get employees with pagination and search
exports.getEmployees = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const department = req.query.department;
        const status = req.query.status;

        // Calculate skip value for pagination
        const skip = (page - 1) * limit;

        // Build search query
        let searchQuery = {};
        
        if (search) {
            searchQuery = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { designation: { $regex: search, $options: 'i' } }
                ]
            };
        }

        // Add department filter if provided
        if (department) {
            searchQuery.department = { $regex: department, $options: 'i' };
        }

        // Add status filter if provided
        if (status) {
            searchQuery.status = status;
        }

        // Get total count for pagination
        const total = await Employee.countDocuments(searchQuery);

        // Get employees
        const employees = await Employee.find(searchQuery)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            data: employees,
            pagination: {
                current: page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};