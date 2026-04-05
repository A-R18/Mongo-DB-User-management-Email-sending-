import Role from "../models/roles.model.js";
import Privilege from "../models/privileges.model.js";
import Module from "../models/modules.model.js";
import Permission from "../models/permissions.model.js";

const addRole = async (req, res) => {
    try {
        const { userRole } = req.body;
        if (!userRole) {
            return res.status(404).json({ alert: "Role not specified!" });
        }

        const roleInserted = await Role.insertOne({ role: userRole });
        if (roleInserted) {
            return res.status(201).json({ message: "Role inserted!" });
        }

    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });

    }
}

const addPrivilege = async (req, res) => {
    try {
        const { userPrivilege } = req.body;
        if (!userPrivilege) {
            return res.status(404).json({ alert: "privilege not specified in input!" });
        }
        const privilegeInserted = await Privilege.insertOne({ privilege: userPrivilege });
        if (privilegeInserted) {
            return res.status(201).json({ message: "Privilege inserted!" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });

    }
}

const addModule = async (req, res) => {
    try {
        const { functionModule } = req.body;
        if (!functionModule) {
            return res.status(404).json({ alert: "Module not specified!" });
        }
        const moduleInserted = await Module.insertOne({ module: functionModule });
        if (moduleInserted) {
            return res.status(201).json({ message: "Module inserted!" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });

    }
}

const addPermission = async (req, res) => {
    try {
        const { role, privilege, module } = req.body;
        const permissionInserted = await Permission.insertOne({
            privilege_ID: privilege,
            role_ID: role,
            module_ID: module
        });
        if (permissionInserted) {
            return res.status(201).json({ message: "Permission inserted!" });
            
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}

export {
    addRole,
    addPrivilege,
    addModule,
    addPermission
}