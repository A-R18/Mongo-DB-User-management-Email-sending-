import Employee_performance from "../models/emp_performance.model.js";
const insertEmPerformanceRecord = async (req, res) => {
    try {
        const { emp_id, emp_cond, emp_punct, emp_details } = req.body;
        const empPerformanceDataMatch = {
            employee_ID: emp_id,
            conduct: emp_cond,
            punctualityScore: emp_punct,
            other_details: emp_details
        }
        const employeePerformanceInserted = await Employee_performance.insertOne(empPerformanceDataMatch);
        if(employeePerformanceInserted){
            res.status(201).json({ message: "Employee performance inserted!" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}
export { insertEmPerformanceRecord }

