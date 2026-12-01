import express from "express";
import { createCustomer, getCustomer } from "../Controller/CustomerController";
import { middleware } from "../utils/middlewares";

const router = express.Router();

router.post("/create", middleware("Admin"), createCustomer);
router.get("/get", middleware("Admin", "Salesman"), getCustomer);

export default router;