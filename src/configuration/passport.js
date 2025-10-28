const passport = require('passport');
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const { UserEntity } = require('../module/user/entity/user.entity');
const { AppDataSource } = require('../providers/typeorm.provider');
const { JWT_SECRET } = require('./envs');

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT_SECRET,
};

passport.use(
  new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
      const userRepository = AppDataSource.getRepository(UserEntity);
      const user = await userRepository.findOne({ where: { id: jwt_payload.id } });

      if (user) {
        return done(null, user);
      } else {
        return done(null, false);
      }
    } catch (error) {
      console.error('Error en la estrategia JWT:', error);
      return done(error, false);
    }
  })
);

module.exports = passport;