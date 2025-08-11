
const jwt = required("jsonwebtoken");
const JWT_SECRET = require("../config")


function userMiddleware(req, res, next) {
    const token = req.headers.token;
    const decoded = jwt.verify(token, JWT_SECRET);
    if(decoded) {
        req.userId = decoded.id;
        next();
    }
    else {
        res.status(401).json({
            message: "Invalid token",
        })
    }
}

module.exports = userMiddleware;