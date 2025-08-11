const {Router} = require("express");
const adminRouter = Router();
const { adminModel, userModel}  = require("../db");
const { courseModel } = require("../db");
const jwt = require("jsonwebtoken");
const {JWT_ADMIN_SECRET} = require("../config")
const bcrypt = require("bcrypt");
const adminMiddleware = require("../middleware/admin");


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
    }, JWT_ADMIN_SECRET);

    res.json({
        status: "success",
        token
    })
})



adminRouter.post('/course', adminMiddleware, async (req,res) => {

    const adminId = req.userId;

    const {title, description, imageUrl, price} = req.body;

   const course =  await courseModel.create({
        title: title,
        description : description,
        imageUrl : imageUrl,
        price : price,
        creatorId: adminId
    })

    res.json({
        message: "Course created successfully",
        course_id: course._id
    })
})


adminRouter.put('/course', adminMiddleware, async (req, res) => {
    const adminId = req.userId;
    const { courseId, title, description, imageUrl, price } = req.body;

    const course = await courseModel.findOneAndUpdate(
        { _id: courseId, creatorId: adminId },
        { title, description, imageUrl, price },
        { new: true }
    );

    res.json({
        message: "course updated successfully",
        course_id: course?._id
    });
});



adminRouter.get('/course/bulk', adminMiddleware, async (req,res) => {

    const adminId = req.userId;

    const courses = await courseModel.find({
        creatorId: adminId
    })
    res.json({
        message: "courses fetched successfully",
        courses: courses
    })
})

adminRouter.delete('/course', adminMiddleware, async (req,res) => {

    const courseId = req.body.courseId;

    const course = await courseModel.deleteOne({
        _id: courseId,
        creatorId: req.userId});

    res.json({
        message: "deleted successfully",
        course_id: course?._id
    });
})

module.exports = adminRouter;