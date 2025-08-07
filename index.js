const express = require('express');
const mongoose = require('mongoose');
const userRouter = require("./routes/user")
const courseRouter = require("./routes/course")
const adminRouter = require("./routes/admin")
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json())

app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/course", courseRouter);

async function main() {
    await mongoose.connect("mongodb+srv://chandrasdb:fONYY3U6wba4HOu0@cluster0.ukfezl7.mongodb.net/course-selling-app")
    console.log("Connected to MongoDB");
    app.listen(3000);
    console.log("Server is running on port 3000");
}

main();