import mongoose, { Schema } from "mongoose";

const permissionsSchema = new Schema({

    privilege_ID: {
        type: mongoose.Schema.Types.ObjectId, ref: "Privilege",
        required: true,
        default: undefined
    },

    role_ID: {
        type: mongoose.Schema.Types.ObjectId, ref: "Role",
        required: true,
        default: undefined
    },

    module_ID: {
        type: mongoose.Schema.Types.ObjectId, ref: "Module",
        required: true,
        default: undefined
    }

});

export default mongoose.model("Permission", permissionsSchema);