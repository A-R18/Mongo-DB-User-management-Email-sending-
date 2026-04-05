import mongoose, { Schema } from "mongoose";
const userRolesSchema = new Schema({
  role: {
        type: String,
        required: true,
        uppercase: true,
        unique: true
    }
});

export default mongoose.model("Role", userRolesSchema);