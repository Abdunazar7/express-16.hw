import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import brandRoutes from "./routes/brandRoutes.js";
import modelRoutes from "./routes/modelRoutes.js";
import phoneRoutes from "./routes/phoneRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import orderDetailRoutes from "./routes/orderDetailRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use("/brands", brandRoutes);
app.use("/models", modelRoutes);
app.use("/phones", phoneRoutes);
app.use("/customers", customerRoutes);
app.use("/orders", orderRoutes);
app.use("/order-details", orderDetailRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});