const Router = require('express').Router();
const { getCheckout } = require('../controllers/checkout.controller');
Router.post('/',getCheckout)
module.exports = Router;