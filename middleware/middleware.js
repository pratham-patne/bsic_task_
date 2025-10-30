const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(403).json({
            status: false,
            message: "No token provided."
        });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(500).json({ status: true, message: "Failed to authenticate token." });
        }
        req.userId = decoded.id;
        req.userPhoneNumber = decoded.userPhoneNumber;
        next();
    });
}

module.exports = verifyToken;