import mongoose, { Schema } from "mongoose";

const citySchema = new Schema({
    city_name: {
        type: String,
        required: true,
        trim: true,
        minlength: 4,
        unique: true
    }

});
export default mongoose.model("City", citySchema);