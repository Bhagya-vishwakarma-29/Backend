const { getCart, addToCart, deleteItemFromCart } = require('../controllers/cart.controller');
const Router = require('express').Router();
Router.get('/',getCart);
Router.post('/', addToCart);
Router.delete('/:id', deleteItemFromCart);
module.exports = Router;