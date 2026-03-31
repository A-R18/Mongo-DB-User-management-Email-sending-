import mongoose, { Schema } from "mongoose";

const employeeSchema = new Schema({

    userID: {
        type: mongoose.Schema.Types.ObjectId, ref: "User",
        unique: true
    },

    departmentID: {
        type: mongoose.Schema.Types.ObjectId, ref: "Department"
    },

    employeeSalary: {
        type: Number,
        default: undefined,
        required: true
    },

    designation: {
        type: String,
        maxlength: 50,
        required: true
    },

    employeeStatus:{
        type: String,
        enum: ["on_probation", "regular", "left", "terminated"],
        default: "on_probation"
    }
});

export default mongoose.model("Employee", employeeSchema);