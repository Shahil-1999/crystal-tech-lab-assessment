const Joi = require('joi');

// Common schema
const employeeSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string()
    .required(),
  salary: Joi.number().positive().required(),
  image_link: Joi.string().uri().optional(),
});

// For login
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

// For update (password optional)
const updateSchema = Joi.object({
  name: Joi.string().min(3).max(100).optional(),
  email: Joi.string().email().optional(),
  password: Joi.string().min(6).optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  salary: Joi.number().positive().optional(),
  image_link: Joi.string().uri().optional(),
});

module.exports = { employeeSchema, loginSchema, updateSchema };
