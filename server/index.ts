console.log("Hello via Bun!");

import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";
import cookieParser from 'cookie-parser';
import adminAuthRoutes from "./Routes/authRoutes/adminLoginRoutes";
import salesmanRoutes from "./Routes/SalesmanRoutes";
import salesmanLoginRoutes from './Routes/authRoutes/salesmanLoginRoutes';
import productsRoutes from "./Routes/ProductsRoutes";
import customersRoutes from "./Routes/CustomersRoutes";
import distributorsRoutes from "./Routes/DistributorsRoutes";
import primaryOrderRoutes from "./Routes/order/PrimaryOrderRoutes"
import secondaryOrderRoutes from "./Routes/order/SecondaryOrder"

const app: Express = express();
const PORT = 3000;

app.use(cors(
    {
        origin: ["http://localhost:5173", "http://localhost:5174", "https://hoppscotch.io/"],
        credentials: true
    }
));

app.use(express.json());
app.use(cookieParser())

app.use("/auth/admin", adminAuthRoutes);
app.use("/auth/salesmen", salesmanLoginRoutes);
app.use("/api/salesman", salesmanRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/customers", customersRoutes);
app.use("/api/distributors", distributorsRoutes);
app.use("/api/primaryOrder", primaryOrderRoutes);
app.use("/api/secondaryOrder", secondaryOrderRoutes);

app.get("/", (req: Request, res: Response) => {
    res.json({
        status: "OK",
        runtime: "Bun",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});