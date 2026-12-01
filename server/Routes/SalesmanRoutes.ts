import express from "express";
import { CreateSalesman, GetSalesman } from "../Controller/Salesman";
import { middleware } from "../utils/middlewares";

const router = express.Router();

router.post("/create", middleware("Admin"), CreateSalesman);
router.get("/get", middleware("Admin"), GetSalesman);

export default router;