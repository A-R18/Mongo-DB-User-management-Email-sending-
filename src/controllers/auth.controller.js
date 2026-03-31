import bcrypt from "bcrypt";
import User from "../models/user.js";
import crypto from "crypto";
import resetPasswordEmail from "../services/mailService.js";

const logUserIn = async (req, res) => {
    try {
        const { mail, pass } = req.body;
        const userExists = await User.findOne({ email: mail });
        if (!userExists) {
            return res.status(404).json({ message: "User not found!" });
        }
        const isVerifiedUser = userExists.is_verified;
        // console.log("User verification status:\n",isVerifiedUser);
        if (!isVerifiedUser) {
            return res.status(402).json({ message: "please verify your email first" });
        }
        console.log("User verification status: \n", isVerifiedUser);
        const passwordMatched = await bcrypt.compare(pass, userExists.password);
        if (passwordMatched) {
            const user = new User;
            const token = await user.generateToken(userExists._id.toString());
            await User.updateOne({ _id: userExists._id.toString() }, { is_active: true });
            return res.status(200).json({ message: "Login successfull!", accToken: token });
        } else {
            return res.status(200).json({ message: "Invalid Credentials" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}


const logUserOut = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.user.id });

        console.log(user);
        if (user && user.is_active) {
            user.is_active = false;
            //This field is only for checking the online presence of user!
            await user.save();
            return res.status(200).json({ message: "Logged out!" });
        } else {
            return res.status(401).json({ message: "Not logged in" });
        }

    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}

const verifyEmail = async (req, res) => {
    try {
        console.log("it runs\n");
        const { token } = req.query;
        if (!token) {
            return res.status(501).json({ alert: "no token provided in link!" })
        }
        const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
        const user = await User.findOne({
            email_ver_token: hashedToken,
            email_ver_token_expiry: { $gt: new Date() }
        });

        if (!user) {
            return res.status(404).json({ message: "Invalid or expired verification token!" });
        }
        user.is_verified = true;
        user.email_ver_token = null;
        user.email_ver_token_expiry = null;
        await user.save();
        return res.status(200).json({ message: "Email verified, you can login now!" });
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}

const forgotPasswordReq = async (req, res) => {
    try {
        //first retrieve the tokens and expiry, and set them in db as well!
        const { userEmail } = req.body;
        const user = new User;
        const { rawToken, hashedToken, tokenExpiry } = await user.generateEmailTokens(60);
        const userExists = await User.findOne({ email: userEmail });
        if (userExists) {
            const subject = "PASSWORD RESET REQUEST";
            const message = "Password reset request has been received on your email.\nIf you've not sent this request, please contact at: support@rozario.com";
            const link = `http://localhost:8080/app/users/reset-password/?`
            userExists.forgot_pass_token = hashedToken;
            userExists.forgot_password_token_expiry = tokenExpiry;
            await userExists.save();
            // sendVerificationEmail = async (to, token, name, subject, message); 
            await resetPasswordEmail(userEmail, rawToken, link, userExists.name, subject, message);
        }
        return res.status(200).json({ message: "If your email exists, you'll receive an email!" });
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}

const resetPasswordGet = async (req, res) => {
    try {
        const { token } = req.query;
        if (!token) {
            return res.status(501).json({ alert: "no token provided in link!" })
        }
        const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
        console.log("hashed Token: \n", hashedToken, "\n");
        const userFound = await User.findOne({
            forgot_pass_token: hashedToken,
            forgot_password_token_expiry: { $gt: new Date() }
        });
        console.log("user is\n", userFound);
        if (!userFound) {
            return res.status(404).json({ message: "Invalid or expired reset token!" })
        }
        return res.status(202).json({ message: "Token is verified!" });

    } catch (error) {
        return res.status(400).json({ error: error.message, stackTrace: error.stack });
    }
}


const resetPasswordPost = async (req, res) => {
    try {
        const { pass, confirm_pass, token } = req.body;
        console.log(pass === confirm_pass, "\n");
        if (pass === confirm_pass) {
            const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
            const user = await User.findOne({ forgot_pass_token: hashedToken, forgot_password_token_expiry: { $gt: new Date() } });
            user.password = pass;
            user.forgot_pass_token = null;
            user.forgot_password_token_expiry = null;
            await user.save();
            return res.status(201).json({ message: "password changed successfully" });
        }
        return res.status(404).json({ message: "passwords don't match!" });

    } catch (error) {
        return res.status(400).json({ error: error.message, stackTrace: error.stack })
    }
}

export {
    logUserIn,
    logUserOut,
    verifyEmail,
    forgotPasswordReq,
    resetPasswordPost,
    resetPasswordGet
}

