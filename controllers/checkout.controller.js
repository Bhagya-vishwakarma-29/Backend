const { getCartByUserId } = require("../services/cart.service");
exports.getCheckout = async(req,res)=>{
    let {userId} = req.body;
    userId = userId?.trim();
    const cart = await getCartByUserId(userId);
    !cart.products && res.json({message:"Cart is empty, cannot proceed to checkout"});
    let totalAmount = 0;
    let totalItems = 0;
    let itemsWithPrices = [];
    cart.products.map((item)=>{
        totalAmount +=  item.price;
        totalItems += item.quantity||1;
        itemsWithPrices.push({id:item.id,price:item.price,quantity:item.quantity||1});
    })
    const timestamp = new Date().toISOString();
    res.json({id:cart.id ,totalAmount,totalItems,itemsWithPrices,timestamp});
}