const Joi = require('joi');

const CreateUserDto = Joi.object({
  username: Joi.string().min(3).max(30).required().messages({
    'string.base': 'El nombre de usuario debe ser un texto',
    'string.empty': 'El nombre de usuario es obligatorio',
    'string.min': 'El nombre de usuario debe tener al menos 3 caracteres',
    'any.required': 'El nombre de usuario es requerido',
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Debe ser un email válido',
    'string.empty': 'El email es obligatorio',
    'any.required': 'El email es requerido',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'La contraseña debe tener al menos 6 caracteres',
    'string.empty': 'La contraseña es obligatoria',
    'any.required': 'La contraseña es requerida',
  }),
});

module.exports = { CreateUserDto };