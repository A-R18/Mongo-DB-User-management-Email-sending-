import Employee from "../models/employee.model.js";

const createEmployee = async (req, res) => {
    try {
        const { user_id, deptID, emp_salary, desg, empStatus } = req.body;
        const employeeDataMatch = {
            userID: user_id,
            departmentID: deptID,
            employeeSalary: emp_salary,
            designation: desg,
            employeeStatus: empStatus
        }

        const employeeCreated = await Employee.insertOne(employeeDataMatch);
        if (employeeCreated) {
            return res.status(201).json({ message: "Employee created successfully!" });
        }

    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}

const viewAllEmployees = async (req, res) => {
    try {
        const employeesFetched = await Employee.find().populate("departmentID").populate({ path: "userID", select: "-_id, name",  populate: { path: "city_ID", select: "-_id,city_name" } });
        if (employeesFetched.length > 0) {
            return res.status(200).json({ message: "Employees fetched", data: employeesFetched });
        } else {
            return res.status(404).json({ message: "Employees not found" });
        }
    } catch (error) {
        return res.status(401).json({ error: error.message, stackTrace: error.stack });
    }
}


export { createEmployee, viewAllEmployees }