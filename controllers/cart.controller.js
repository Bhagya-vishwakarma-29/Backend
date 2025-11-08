const { getCartByUserId } = require("../services/cart.service");
const db = require("../config/db.config");
exports.getCart = async (req, res) => {
    let { userId } = req.query;
    userId = userId?.trim();
    let cart = await getCartByUserId(userId);
    let totalItems = 0;
    let totalAmount = 0;
    if (cart.products.length > 0) {
        cart.products.map((item) => {
            totalItems += item.quantity || 1;
            totalAmount += item.price;
        })
    }
    const data = totalItems ? { cart, totalItems, totalAmount } : { cart };
    res.json(data);
}
exports.addToCart = async (req, res) => {
    let { userId, products } = req.body;
    userId = userId?.trim();
    const existingCart = await getCartByUserId(userId);
    if (existingCart) {
        const updatedProducts = [...products];
        const updatedCart = { ...existingCart, products: updatedProducts };
        await db.cart.update({
            where: { id: existingCart.id },
            data: { products: updatedProducts }
        });
        res.json({ message: 'Cart updated successfully', cart: updatedCart });
        return;
    }
    const data = { userId, products };
    const result = await db.cart.create({ data });
    res.json({ message: 'Cart created successfully', cart: result });
}
exports.deleteItemFromCart = async (req, res) => {
    let { id } = req.params;
    let { userId } = req.query;
    userId = userId?.trim();
    id = id?.trim();
    const cart = await getCartByUserId(userId);
    if (!cart) { return res.status(404).json({ message: 'Cart not found' }); }
    const updatedProducts = cart.products.filter(product => product.id != id);
    const updatedCart = { ...cart, products: updatedProducts };
    await db.cart.update({
        where: { userId },
        data: { products: updatedProducts }
    });
    res.json({ message: 'Item deleted successfully', cart: updatedCart });
}