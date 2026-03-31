import { Router } from "express";
const router = Router();
router.get("/sys-check", (req, res) => {
    res.status(200).json({ message: "system works properly" });
});

export default router;