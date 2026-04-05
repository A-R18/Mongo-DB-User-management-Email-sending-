import { Router } from "express";
import {
    deleteUser,
    insertUserData,
    showAllUsers,
    showAllUsersWithCities,
    updateUser
} from "../controllers/crud.js";

import {
    forgotPasswordReq,
    logUserIn,
    logUserOut,
    resetPasswordGet,
    resetPasswordPost,
    verifyEmail
} from "../controllers/auth.controller.js";
import { authorizeUser } from "../middleware/authorize.js";
import { checkPermission } from "../middleware/permissionSpecifier.mid.js";
const router = Router();
router.route("/save-user-data")
    .post( authorizeUser, checkPermission("CREATE", "USERS"),  insertUserData);

router.route("/show-users")
    .get(authorizeUser, checkPermission("READ", "USERS"), showAllUsers);

router.route("/delete-user/:userId")
    .post(authorizeUser, checkPermission("DELETE", "USERS"), deleteUser);

router.route("/update-user")
    .post(authorizeUser, checkPermission("UPDATE", "USERS"), updateUser);

router.route("/login")
    .post(logUserIn);

router.route("/logout")
    .post(authorizeUser, checkPermission("READ", "USERS"), logUserOut);

router.route("/verify-email")
    .post(verifyEmail);

router.route("/forgot-password")
    .post(forgotPasswordReq);

router.route("/reset-password")
    .get(checkPermission("READ", "USERS"), resetPasswordGet);

router.route("/reset-password")
    .post(resetPasswordPost);

router.route("/show-users-with-cities")
    .get(authorizeUser, checkPermission("READ", "USERS"), showAllUsersWithCities);
/* experimental route(s): */
// router.post("/check-password", checkPassword);
export default router;