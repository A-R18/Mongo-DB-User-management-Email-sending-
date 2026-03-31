import { Router } from "express";
import { insertDept } from "../controllers/department.controller.js";
const router = Router();

router.route("/add-department").post(insertDept);

export default router;