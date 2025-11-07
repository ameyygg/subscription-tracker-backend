require('dotenv').config();

const express = require('express');
const { z, email } = require('zod');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { UserModel } = require('../models/UserModel')

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

const signupSchema = z.object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters')
})

const signinSchema = z.object({
    email: z.string().email('Invalid email format'),
    password: z.string().min(1, 'Password is required')
})

router.post('/signup', async (req, res) => {
    try{
        const parsedBody = signupSchema.safeParse(req.body);

        if(!parsedBody.success){
            return res.json({
                message: 'Incorrect format!',
                errors: parsedBody.error.issues.map(err => err.message)
            })
        }

        const { firstName, lastName, email, password } = parsedBody.data;

        const existingUser = await UserModel.findOne({
            email: email
        })

        if(existingUser){
            return res.json({
                message: 'An account with this email already exists!'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await UserModel.create({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: hashedPassword
        })

        res.json({
            message: 'User added successfully!'
        })
    } catch(error){
        console.log('Signup error: ', error);
    }
})

router.post('/signin', async (req, res) => {
    try{
        const parsedBody = signinSchema.safeParse(req.body);

        if(!parsedBody.success){
            return res.json({
                message: 'Incorrect format!',
                errors: parsedBody.error.issues.map(err => err.message)
            })
        }

        const { email, password } = parsedBody.data;

        const user = await UserModel.findOne({
            email: email
        })

        if(!user){
            return res.json({
                message: 'User not found!'
            })
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if(!passwordMatch){
            return res.json({
                message: "Incorrect password!"
            })
        }

        const token = jwt.sign(
            { id: user._id }, 
            JWT_SECRET,
            { expiresIn: '3d'}
        )

        res.json({
            token: token
        })
    } catch(error){
        console.log('Signin error: ', error);
    }
})

module.exports = router;