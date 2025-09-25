const {Employee} = require('../models/index')
const bcrypt = require('bcrypt');
require('dotenv').config();
const jwt = require('jsonwebtoken');
async function createEmployee(req, res) {
    try {
        const { name, email, password, phone, salary } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const empData = await Employee.create({
            name,
            email,
            password: hashedPassword,
            phone,
            salary,
            image_link: `/uploads/${req.file.filename}`

        });
       return res.status(201).json({ message: 'Employee created successfully', employee: empData });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }

}

async function loginEmployee(req, res) {
    try {
        const { email, password } = req.body;
        const employee = await Employee.findOne({ where: { email, is_deleted: false } });
        if(!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        const isMatch = await bcrypt.compare(password, employee.password);
        if(!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: employee.id, email:employee.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(200).json({ message: 'Login successful', token, employee });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
        
    }
}

async function updateEmployee(req, res) {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if(!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        await employee.update(req.body);
        return res.status(200).json({ message: 'Employee updated successfully', employee });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

async function deleteEmployee(req, res) {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if(!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        await employee.update({ is_deleted: true });
        return res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
        
    }
}

async function getAllEmployees(req, res) {
    try {
        const {page = 1, limit = 10} = req.query;
        const employees = await Employee.findAndCountAll({
            where: { is_deleted: false },
            limit: +(limit),
            offset: (page - 1) * limit,
        });
        return res.status(200).json({ 
            total: employees.count,
            page: +(page),
            pages: Math.ceil(employees.count / limit),
            employees: employees.rows
         });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function getEmployeeById(req, res) {
    try {
        const employee = await Employee.findOne({
            where: { id: req.params.id, is_deleted: false }
        });
        if(!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        return res.status(200).json({ employee });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = {
    createEmployee,
    loginEmployee,
    updateEmployee,
    deleteEmployee,
    getAllEmployees,
    getEmployeeById
}