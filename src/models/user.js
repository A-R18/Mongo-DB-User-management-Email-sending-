import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import fs from "node:fs";
import { importPKCS8, SignJWT } from "jose";
import crypto from "crypto";
const userSchema = new Schema({

    name: {
        type: String,
        required: true,
        minlength: 5,
        maxlength: 60,
        trim: true
    },

    email: {
        type: String,
        maxlength: 35,
        required: true,
        unique: true,
        lowercase: true,
    },

    password: {
        type: String,
        minlength: 8,
        maxlength: 64,
        required: true,
    },

    DOB: {
        type: Date,
        required: true,
    },

    address: {
        type: String,
        maxlength: 350,
        required: true,

    },

    city_ID: {
        type: mongoose.Schema.Types.ObjectId, ref: "City",
        required: true
    },

    role_ID: {
        type: mongoose.Schema.Types.ObjectId, ref: "Role",
        required: true
    },

    ph_no: {
        type: String,
        min: 11,
        max: 13,
        required: true,
    },

    is_active: {
        type: Boolean,
        required: true,
        default: false
    },

    is_verified: {
        type: Boolean,
        required: true,
        default: false
    },

    email_ver_token: {
        type: String,
        default: undefined
    },

    email_ver_token_expiry: {
        type: Date,
        default: undefined
    },

    forgot_pass_token: {
        type: String,
        default: undefined
    },

    forgot_password_token_expiry: {
        type: Date,
        default: undefined
    },

},
    {
        timestamps: true
    });

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.pre("updateOne", async function () {
    const update = this.getUpdate();
    if (update?.$set?.password) {
        update.$set.password = await bcrypt.hash(update?.$set?.password, 10);
    }
});

userSchema.methods.matchPassword = async function (passwordToBeChecked) {
    return await bcrypt.compare(passwordToBeChecked, this.password);
}

userSchema.methods.generateToken = async function (userID) {
    const rawPrivateKey = fs.readFileSync("./src/keys/private.pem", "utf-8");
    const privateKeyCrypt = await importPKCS8(rawPrivateKey, "EdDSA");
    const token = await new SignJWT({
        id: userID
    })
        .setProtectedHeader({ alg: "EdDSA" })
        .setIssuedAt()
        .setExpirationTime("5m")
        .sign(privateKeyCrypt);
    return token;
}


userSchema.methods.generateEmailTokens = async function (minutes) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    const tokenExpiry = Date.now() + minutes * 60 * 1000;
    return { rawToken, hashedToken, tokenExpiry };
}

export default mongoose.model("User", userSchema);