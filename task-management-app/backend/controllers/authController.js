const User = require("../models/User");
const jwt = require('jsonwebtoken')

exports.signup = async (req, res) => {
    const { email, passoword } = req.body;
    try{
        let user = await User.findOne({ email });
        if(user){
            return res.status(400).json({ msg: 'User exists' })
        }
        user = new User({ email, passoword });
        await user.save();

        console.log(user);
        
        
        const token = jwt.sign({ id: user.id }, process.env.JWT_TOKEN, { expiresIn: '1h' });
        res.json({ token })
        
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try{
        let user = await User.findOne({ email });
        if (!user){
            return res.status(400).json({ msg: 'Invalid credentials' })
        }
        
        const isMatch = await User.matchPassword(password);
        if (!isMatch){
            return res.status(400).json({ msg: 'Invalid credentials' })
        }
        
        const token = jwt.sign({ id: user.id }, process.env.JWT_TOKEN, { expiresIn: '1h' });
        res.json({ token })
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};