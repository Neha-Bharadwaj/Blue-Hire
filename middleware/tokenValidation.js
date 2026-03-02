import jwt from "jsonwebtoken";

export default function validateToken(req, res, next) {
    try {
        // Get Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: "Please Login First"
            });
        }

        // Format: Bearer <token>
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach decoded user to request
        req.user = {
            id: decoded.id,
            email: decoded.email
        };

        // Continue to API logic
        next();

    } catch (error) {
        console.log("Token validation error => ", error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token"
        });
    }
}
