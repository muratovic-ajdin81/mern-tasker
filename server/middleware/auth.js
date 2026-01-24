import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function auth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [type, token] = header.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({ error: "Nedostaje token." });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(payload.userId).select("email role");
    if (!user) {
      return res.status(401).json({ error: "Nevažeći token (korisnik ne postoji)." });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: "Nevažeći token." });
  }
}
