import { Router } from "express";
import { addToCart, getCart } from "../controllers/cartController";

const router = Router();
router.post("/:cartId/add", addToCart);
router.get("/:cartId", getCart);

export default router;
