const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    const token = req.header('auth-token');
    if(!token){
        return res.status(401).json({ msg: 'No token' });
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        res.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ msg: 'Token is invalid' });
    }
}