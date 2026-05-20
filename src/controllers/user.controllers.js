const User = require('../models/user.models');
const bcrypt = require('bcrypt');

const SignUp = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;
    try { 
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const user = await User.findOne({email});
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        });
        

        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {

        console.error(error);
        res.status(500).json({ message: "Internal server error!" });
    }
};

const SignIn = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        

        
        res.status(200).json({ message: 'Sign in successful!', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error!" });
    }
};


module.exports = {
    SignUp,
    SignIn
};