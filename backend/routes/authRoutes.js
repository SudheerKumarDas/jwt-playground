import express from "express";
import { register, login, getProfile, logout} from "../controllers/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.get("/profile", protectRoute ,getProfile)
router.post("/logout",logout)

export default router;