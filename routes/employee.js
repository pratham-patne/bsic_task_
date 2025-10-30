const express = require('express');
const router = express.Router();
const employeeController = require('../controller/employeeController');
const { validateEmployee, validatePaginationParams } = require('../middleware/validationMiddleware');
const verifyToken = require('../middleware/middleware');

// Apply token verification to all routes
router.use(verifyToken);

router.post('/', employeeController.createMultipleEmployees);

router.get('/', verifyToken,validatePaginationParams, employeeController.getEmployees);

module.exports = router;