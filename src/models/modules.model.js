import mongoose, { Schema } from "mongoose";

const modulesSchema = new Schema({
  module: {
        type: String,
        required: true,
        uppercase: true,
        unique: true
    }
});
export default mongoose.model("Module", modulesSchema);