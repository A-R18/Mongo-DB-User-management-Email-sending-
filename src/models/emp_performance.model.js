import mongoose, {Schema} from "mongoose";

const empPerformanceSchema = new Schema({
    employee_ID: {
        type: mongoose.Schema.Types.ObjectId, ref:"Employee",
        required: true
    },

    conduct:{
        type:String,
        enum: ["excellent", "good", "bad", "not_specified" ],
        default: "not_specified",
        required: true
    },
    
    punctualityScore:{
       type: String,
       enum: [5,6,7,8,9,10, "not_specified"],
       default: "not_specified",
       required: true
    }, 
    
    other_details:{
        type:String,
    }
});

export default mongoose.model("EmployeePerformance", empPerformanceSchema);