import mongoose, { Schema } from "mongoose";

const privilegesSchema = new Schema({
   privilege: {
        type: String,
        required: true,
        uppercase: true,
        unique: true

    }
});
export default mongoose.model("Privilege", privilegesSchema);