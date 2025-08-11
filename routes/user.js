const { Router } = require("express");
const mongoose = require("mongoose");
const { userModel } = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const z = require("zod");
const JWT_SECRET = require("../config")

const userRouter = Router();

const userSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(1),
    lastName: z.string().min(1)
});


    userRouter.post('/signup',async (req, res) => {

        const {email, password, firstName, lastName} = req.body;
        const parsedData = userSchema.safeParse(req.body);
        if (!parsedData.success) {
            return res.status(400).json({
                message: "Invalid input",
                errors: parsedData.error.errors
            });
        }

        const existingUser = await userModel.find({ email: email });

        if (existingUser.length > 0) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        await userModel.create({
            email,
            password,
            firstName,
            lastName
        })
        res.json({
            message: "User created successfully"
        })
    });


    userRouter.post('/login', async(req, res) => {
        const { email, password } = req.body;
        const user = await userModel.findOne({
            email: email,
            password: password
        });
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }
        const token = jwt.sign({
            id: user._id,
        }, JWT_SECRET);
        res.json({
            message: "User logged in successfully",
            token: token
        });
    })

    userRouter.get('/purchases', (req, res) => {
    res.json({
        message: "signup endpoint"
    })
})


module.exports = userRouter