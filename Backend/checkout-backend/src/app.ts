import express from "express";
import bodyParser from "body-parser";
import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";
import { sequelize } from "./models"; // side-effect: models loaded

const app = express();
app.use(bodyParser.json());

app.get("/", (_req, res) => res.json({ ok: true, msg: "Checkout backend running" }));

app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

export default app;
