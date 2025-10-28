const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { AppDataSource, connectDatabase } = require('../../../providers/typeorm.provider');
const { UserEntity } = require('../entity/user.entity');
const envs = require('../../../configuration/envs');

let io = null;

function setSocketIO(socketInstance) {
  io = socketInstance;
}

class UserController {
  static async register(req, res) {
    try {
      const { username, email, password } = req.body;
      const userRepo = AppDataSource.getMongoRepository(UserEntity);

      const existingUser = await userRepo.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: 'El email ya está registrado' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = userRepo.create({
        username,
        email,
        password: hashedPassword,
        isOnline: false,
      });

      await userRepo.save(newUser);

      if (io) {
        io.emit('user_registered', {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
        });
      }

      res.status(201).json({
        message: 'Usuario registrado correctamente',
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
        },
      });
    } catch (error) {
      console.error('Error al registrar usuario:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const userRepo = AppDataSource.getMongoRepository(UserEntity);

      const user = await userRepo.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Contraseña incorrecta' });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

      if (io) {
        io.emit('user_logged_in', {
          id: user.id,
          username: user.username,
          email: user.email,
        });
      }

      res.json({
        message: 'Inicio de sesión exitoso',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
        },
      });
    } catch (error) {
      console.error('Error en login:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  static async getAllUsers(req, res) {
    try {
      const userRepo = AppDataSource.getMongoRepository(UserEntity);
      const users = await userRepo.find();
      res.json(users.map(u => ({ ...u, password: undefined })));
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }

  static async deleteUser(req, res) {
    try {
      const userRepo = AppDataSource.getMongoRepository(UserEntity);
      const user = await userRepo.findOne({ where: { id: req.params.id } });

      if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }

      await userRepo.delete(req.params.id);

      if (io) {
        io.emit('user_deleted', {
          id: user.id,
          username: user.username,
          email: user.email,
        });
      }

      res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
}

module.exports = { UserController, setSocketIO };