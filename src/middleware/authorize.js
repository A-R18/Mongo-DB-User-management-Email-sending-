import { jwtVerify, importSPKI } from "jose";
import { readPublicKey } from "../utils/readFiles.js";
import User from "../models/user.js"
const authorizeUser = async (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) {
        return res.status(404).json({ alert: "No token provided!" });
    }
    const tokenProvided = header.split(" ")[1];
    try {
        const rawPublicKey = await readPublicKey();
        const publickey = await importSPKI(rawPublicKey, "EdDSA");
        console.log(publickey);
        const { payload } = await jwtVerify(tokenProvided, publickey);
        const userFound = await User.findOne({ _id: payload.id.toString(), is_active: true });
        if (!userFound) {
            return res.status(404).json({ alert: "Access not granted, please login!" });
        }
        req.user = {
            id: userFound._id.toString(),
            name: userFound.name,
            email: userFound.email,
            contact: userFound.ph_no,
        }
        console.log("req.user Data is: \n", req.user);
        next();
    } catch (error) {
        return res.status(401).json({ error: error.message, message: "Invalid or expired token!" });
    }
}

export { authorizeUser }