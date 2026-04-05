import { Router } from "express";
import { addModule, addPermission, addPrivilege, addRole } from "../controllers/permissions.controller.js";
const router = Router();

router.route("/add-privilege").post(addPrivilege);
router.route("/add-role").post(addRole);
router.route("/add-module").post(addModule);
router.route("/add-permission").post(addPermission);

export default router;