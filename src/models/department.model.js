import mongoose, {Schema} from "mongoose";

const deptSchema = new Schema({
    deptName:{
        type: String,
        unique: true,
        required: true,
        minlength: 5,
        trim: true
    }
});

export default mongoose.model("Department", deptSchema);