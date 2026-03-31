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
const router = Router();

router.post("/save-user-data", insertUserData);
router.get("/show-users", authorizeUser, showAllUsers);
router.post("/delete-user/:userId", authorizeUser, deleteUser);
router.post("/update-user", authorizeUser, updateUser);
router.post("/login", logUserIn);
router.post("/logout", authorizeUser, logUserOut);
router.post("/verify-email", verifyEmail);
router.post("/forgot-password", forgotPasswordReq);
router.get("/reset-password", resetPasswordGet);
router.post("/reset-password", resetPasswordPost);
router.get("/show-users-with-cities", authorizeUser, showAllUsersWithCities);
/* experimental route(s): */
// router.post("/check-password", checkPassword);
export default router;