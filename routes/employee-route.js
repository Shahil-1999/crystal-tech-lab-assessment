const express = require('express');
const router = express.Router();
const employeeController = require('../controller/employee-controller');
const upload = require('../middleware/file-middleware');
const validate = require("../middleware/validate-middleware");
const authMiddleware = require("../middleware/auth-middleware");
const { employeeSchema, loginSchema, updateSchema } = require("../validations/validation");


// Create a new employee
router.post('/create-employees',validate(employeeSchema), upload.single("image"), employeeController.createEmployee);
router.post('/employees-login',validate(loginSchema), employeeController.loginEmployee);
// Get all employees with pagination
router.put('/update-employees/:id',validate(updateSchema),authMiddleware, employeeController.updateEmployee);
router.get('/employee-by-id/:id',authMiddleware, employeeController.getEmployeeById);
router.get('/all-employees',authMiddleware, employeeController.getAllEmployees);
router.delete('/delete-employee/:id',authMiddleware, employeeController.deleteEmployee);

module.exports = router;