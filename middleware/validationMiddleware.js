const validateEmployee = (req, res, next) => {
    const { name, department, designation } = req.body;
    
    if (!name || !department || !designation) {
        return res.status(400).json({
            success: false,
            error: 'Name, department, and designation are required fields'
        });
    }

    // Validate status if provided
    if (req.body.status && !['Permanent', 'Contract', 'Intern'].includes(req.body.status)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid status value. Must be one of: Permanent, Contract, Intern'
        });
    }

    next();
};

const validatePaginationParams = (req, res, next) => {
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);

    if (page && page < 1) {
        return res.status(400).json({
            success: false,
            error: 'Page number must be greater than 0'
        });
    }

    if (limit && limit < 1) {
        return res.status(400).json({
            success: false,
            error: 'Limit must be greater than 0'
        });
    }

    next();
};

module.exports = {
    validateEmployee,
    validatePaginationParams
};