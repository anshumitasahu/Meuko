import express from "express";
import { CreateSalesman, GetSalesman } from "../Controller/Salesman";
import { middleware } from "../utils/middlewares";
import { CreateDistributors, getDistributor } from "../Controller/DistributorControllers";

const router = express.Router();

router.get("/get", middleware("Admin", "Salesman"), getDistributor);
router.post("/create", middleware("Admin"), CreateDistributors);

export default router;