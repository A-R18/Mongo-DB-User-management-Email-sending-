import Department from "../models/department.model.js";

const insertDept = async (req, res) => {
    try {
        const { department } = req.body;
        const departmentInserted = await Department.insertOne({ deptName: department });
        if (departmentInserted) {
            return res.status(201).json({ message: "Department inserted!" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}
export { insertDept }