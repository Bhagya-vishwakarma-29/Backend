const db = require('../config/db.config');
exports.checkUsernameExists = async (req, res) => {
    const { username } = req.query;    
    if(!username){
        return res.status(400).json({ message: 'Username query parameter is required' });
    }
    const user = await db.user.findUnique({ where: { username } });
    if (user) {
        return res.json({ exists: true,id: user.id });  
    } 
    return res.json({ exists: false }); 
}
exports.createUser = async (req, res) => {
    let { username } = req.body;
    username = username?.trim();
    if(!username){
        return res.status(400).json({ message: 'Username query parameter is required' });
    }
    const existingUser = await db.user.findUnique({ where: { username } }); 
    if (existingUser) { 
        return res.status(400).json({ message: 'Username already exists' });
    }
    const newUser = await db.user.create({ data: { username } });
    res.status(201).json({ message: 'User created successfully', user: newUser });
}