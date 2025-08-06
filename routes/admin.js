const {Router} = require("express");
const adminRouter = Router();

adminRouter.post('/login', (req, res) => {
    res.json({
        message: "signup endpoint"
    })
})

adminRouter.post('/signup', (req, res) => {
    res.json({
        message: "signup endpoint"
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

module.export = adminRouter;