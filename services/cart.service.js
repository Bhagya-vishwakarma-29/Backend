const db = require("../config/db.config");
const getCartByUserId = async (userId) => { 
    const cart = await db.cart.findUnique({where:{userId}});
    return cart;
}       
module.exports = {getCartByUserId};