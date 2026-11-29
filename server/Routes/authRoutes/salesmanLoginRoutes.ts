import express from "express";
import { salesmanLogin } from "../../Controller/auth/salesmanLoginController";
import { middleware } from "../../utils/middlewares";
import { Me } from "../../Controller/me";

const router = express.Router();

router.post("/salesman", salesmanLogin);
router.get("/me", middleware('Salesman'), Me)

export default router;