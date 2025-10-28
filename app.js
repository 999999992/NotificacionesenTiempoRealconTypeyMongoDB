const express = require('express');
const cors = require('cors');
const { json } = require('express');
const userRoutes = require('./src/module/user/schema/user.route');
const { errorHandler } = require('./src/middlewares/error.middleware');
const passport = require('./src/configuration/passport');
const envs = require('./src/configuration/envs');

const app = express();

app.use(cors());
app.use(json());
app.use(passport.initialize());

app.use('/api/users', userRoutes);

app.use(errorHandler);

module.exports = app;