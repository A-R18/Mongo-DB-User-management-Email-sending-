import mongoose from "mongoose";
import User from "../models/user.js";
import Permissions from "../models/permissions.model.js";

const checkPermission = (privilege, module) => async (req, res, next) => {
    try {

        const hasPermission = await Permissions.aggregate([
            {
                $match: {
                    role_ID: req.user.role_id
                }
            },
            {
                $lookup: {
                    from: "modules",
                    localField: "module_ID",
                    foreignField: "_id",
                    as: "modulesPermitted"
                }
            },
            { $unwind: "$modulesPermitted" },

            {
                $lookup: {
                    from: "privileges",
                    localField: "privilege_ID",
                    foreignField: "_id",
                    as: "privilegesAlloted"
                }
            },
            { $unwind: "$privilegesAlloted" },

            {
                $lookup: {
                    from: "roles",
                    localField: "role_ID",
                    foreignField: "_id",
                    as: "rolesAlloted"
                }
            },
            { $unwind: "$rolesAlloted" },

            {
                $match: {
                    "modulesPermitted.module": module,
                    "privilegesAlloted.privilege": privilege,
                    "rolesAlloted.role": req.user.role
                }
            }
        ]);
        if(hasPermission.length === 1){
             next();
        }else{

            return res.status(401).json({ alert: "Access deined!"});
        }


        const availablePermissions = await User.aggregate([
            { $match: { _id: new mongoose.Types.ObjectId(req.user.id) } },

            {
                $lookup: {
                    from: "permissions",
                    localField: "role_ID",
                    foreignField: "role_ID",
                    as: "availablePermission"
                },

            },
            { $unwind: "$availablePermission" },//works upto here

            {
                $lookup: {
                    from: "privileges",
                    localField: "availablePermission.privilege_ID",
                    foreignField: "_id",
                    as: "availablePrivilege"
                }
            },
            { $unwind: "$availablePrivilege" },

            {
                $lookup: {
                    from: "modules",
                    localField: "availablePermission.module_ID",
                    foreignField: "_id",
                    as: "availableModule"
                }
            },
            { $unwind: "$availableModule" },

            {
                $lookup: {
                    from: "roles",
                    localField: "availablePermission.role_ID",
                    foreignField: "_id",
                    as: "availableRole"
                }
            },
            { $unwind: "$availableRole" },

            {
                $project: {
                    privilege: "$availablePrivilege.privilege",
                    module: "$availableModule.module",
                    role: "$availableRole.role"
                }
            },

            {
                $group: {
                    _id: "$_id",
                    permissions: {
                        $push: { $concat: [{ $toString: "$privilege" }, " / ", { $toString: "$module" }, " / ", { $toString: "$role" }] }

                    }
                }
            }
        ]);
      

    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}
export { checkPermission };