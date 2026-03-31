import { Router } from "express";
import { createEmployee, viewAllEmployees } from "../controllers/employee.controller.js";
import { insertEmPerformanceRecord } from "../controllers/emp_performance.controller.js";
const router = Router();
router.route("/insert-employee").post(createEmployee);
router.route("/show-employees").get(viewAllEmployees);

router.route("/insert-employee-performance-record")
.post(insertEmPerformanceRecord);

export default router;