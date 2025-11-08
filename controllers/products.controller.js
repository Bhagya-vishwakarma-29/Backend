exports.getProducts=async (req, res) => {
    const data = await fetch(process.env.EXTERNAL_API_URL+'/products');
    const products = await data.json();
    res.json(products);
}