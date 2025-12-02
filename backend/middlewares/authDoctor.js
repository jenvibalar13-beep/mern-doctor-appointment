import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    // use lowercase when reading header
    const dtoken = req.headers.dtoken; 

    if (!dtoken) {
      return res.json({ success: false, message: 'Not Authorized. Login Again.' });
    }

    const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);
    req.docId = token_decode.id;
    next();

  } catch (error) {
    console.log("JWT Verify Error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

export default authDoctor;
