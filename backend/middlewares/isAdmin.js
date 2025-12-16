import jwt from "jsonwebtoken";

export const isAdmin = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: "Please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (decoded.email === process.env.ADMIN_EMAIL) {
      next(); // ✅ Admin access granted
    } else {
      return res.status(401).json({ success: false, message: "Please login first" });
    }
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
