const Joi = require('joi');

const UpdateUserDto = joi.object({
  username: joi.string().min(3).max(30).optional(),
  email: joi.string().email().optional(),
  password: joi.string().min(6).optional(),
  isOnline: joi.boolean().optional(),
}).min(1).messages({
   'object.min': 'Debes enviar al menos un campo para actualizar',
});

module.exports = { UpdateUserDto};