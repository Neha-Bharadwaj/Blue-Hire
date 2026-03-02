import ConnectDB from '@/DB/connectDB';
import User from '@/models/User';
import Joi from 'joi';
import { compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';

const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export default async function handler(req, res) {

    // ✅ Allow only POST
    if (req.method !== 'POST') {
        return res.status(405).json({
            success: false,
            message: 'Method Not Allowed',
        });
    }

    try {
        // ✅ Connect to DB
        await ConnectDB();

        const { email, password } = req.body;

        // ✅ Validate input
        const { error } = schema.validate({ email, password });
        if (error) {
            return res.status(400).json({
                success: false,
                message: error.details[0].message.replace(/['"]+/g, ''),
            });
        }

        // ✅ Check user
        const checkUser = await User.findOne({ email });
        if (!checkUser) {
            return res.status(401).json({
                success: false,
                message: 'Account not found',
            });
        }

        // ✅ Compare password
        const isMatch = await compare(password, checkUser.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Incorrect password',
            });
        }

        // ✅ Generate JWT (FIXED ENV NAME)
        const token = jwt.sign(
            {
                id: checkUser._id,
                email: checkUser.email,
            },
            process.env.JWT_SECRET,   // ✅ FIXED
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: checkUser._id,
                name: checkUser.name,
                email: checkUser.email,
            },
        });

    } catch (error) {
        console.error('Error in login (server) => ', error);
        return res.status(500).json({
            success: false,
            message: 'Something went wrong. Please try again later.',
        });
    }
}
