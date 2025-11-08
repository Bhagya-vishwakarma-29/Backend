const { checkUsernameExists,createUser } = require('../controllers/user.controller');
const Router = require('express').Router();
Router.get('/',checkUsernameExists);
Router.post('/',createUser);
module.exports = Router;