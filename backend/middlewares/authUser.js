import jwt from "jsonwebtoken";
const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.json({ success: false, message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();

  } catch (error) {
    console.log("JWT Verify Error:", error.message);
    res.json({ success: false, message: "Invalid Token" });
  }
};

export default authUser;