import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Username, email and password are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long'
            });
        }

        const selectedRole = role || 'member';

        if (!['admin', 'member'].includes(selectedRole)) {
            return res.status(400).json({
                message: 'Invalid role'
            });
        }

        const normalizedEmail = email.toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User with this email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = new User({
    username,
    email,
    password: hashedPassword,
    role: "member"
});
        await user.save();

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(400).json({
                message: 'User with this email already exists'
            });
        }

        res.status(500).json({
            message: 'Internal server error'
        });
    }
});
// LOGIN API
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }
        // Generate JWT token
const token = jwt.sign(
    {
        userId: user._id,
        role: user.role,
        tokenVersion: user.tokenVersion
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
);
        // Login success
        res.status(200).json({
    message: 'Login successful',
    token: token,
    user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    }
        });

    } catch (error) {
        console.error('Login Error:', error);

        res.status(500).json({
            message: 'Internal server error'
        });
    }
});

// PROTECTED PROFILE API
router.get('/profile', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'Profile fetched successfully',
            user
        });

    } catch (error) {
        res.status(500).json({
            message: 'Internal server error'
        });
    }
});
export default router;