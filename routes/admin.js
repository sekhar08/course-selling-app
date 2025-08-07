const {Router} = require("express");
const adminRouter = Router();
const { adminModel, userModel}  = require("../db");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "SUPERSECRETKEYs";
const bcrypt = require("bcrypt");


adminRouter.post('/signup', async (req, res) => {
    const {email, password, firstName, lastName} = req.body;

    await adminModel.create({
        email,
        password,
        firstName,
        lastName
    })
    res.json({
        status: "success",
    })
})


adminRouter.post('/login', async (req, res) => {
    const {email, password} = req.body;
    const admin = await adminModel.findOne({
        email,
        password
    })
    if (!admin) {
        res.json({
            status: "error",
        })
    }
    const token = jwt.sign({
        id: admin._id
    }, JWT_SECRET);

    res.json({
        status: "success",
        token
    })
})

adminRouter.post('/course', (req,res) => {
    res.json({
        message: "signup endpoint"
    })
})


adminRouter.put('/course', (req,res) => {
    res.json({
        message: "signup endpoint"
    })
})


adminRouter.get('/course/bulk', (req,res) => {
    res.json({
        message: "signup endpoint"
    })
})

adminRouter.delete('/course', (req,res) => {
    res.json({
        message: "signup endpoint"
    })
})

module.exports = adminRouter;