const User = require('../models/user.models');
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');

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

        const userResponse = {
            id: newUser._id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email
        };

        res.status(201).json({ message: 'User created successfully', user: userResponse });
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

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        
        const token = jwt.sign({ id: user._id, firstName: user.firstName }, process.env.JWT_SECRET, { expiresIn: '1h' });

        const userResponse = {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            token:token,
            role: user.role
        };

        res.status(200).json({ message: 'Sign in successful!', user: userResponse });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error!" });
    }
};

const makeAdmin = async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found!' });
        }
        user.role = 'admin';
        await user.save();

        res.status(200).json({ message: 'User role updated to admin' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error!" });
    }
};

const getAllUsers = async (req, res) => {
   
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'You are not authorized to perform this action!' });
    }
    try {
      
        const users = await User.find({}, { password: 0 });

        if (!users || users.length === 0) {
            return res.status(200).json({ message: "No users found", users: [] });
        }

        res.status(200).json({ users });
    } catch (error) {
        console.error("Error in getAllUsers:", error);
        res.status(500).json({ message: "Internal server error!" });
    }
};

module.exports = {
    SignUp,
    SignIn,
    makeAdmin,
    getAllUsers
};