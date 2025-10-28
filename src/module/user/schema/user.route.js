const express = require('express');
const router = express.Router();
const { UserController } = require('./user.controller');
const { validateDto } = require('../../../middlewares/validator.middleware');
const { CreateUserDto } = require('./user.create.dto');
const { authMiddleware } = require('../../../middlewares/auth.middleware');

router.post('/register', validateDto(CreateUserDto), UserController.register);
router.post('/login', UserController.login);
router.get('/', UserController.getAllUsers);
router.delete('/:id', authMiddleware, UserController.deleteUser);

module.exports = router;