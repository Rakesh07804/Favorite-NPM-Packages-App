import { Request, Response } from "express";
import CheckoutService from "../services/checkoutService";
import { Product } from "../models";

export async function addToCart(req: Request, res: Response) {
  const cartId = Number(req.params.cartId || 1);
  const { productId } = req.body;
  if (!productId) return res.status(400).json({ error: "productId required" });

  const product = await Product.findByPk(productId);
  if (!product) return res.status(404).json({ error: "product not found" });

  const row = await CheckoutService.addToCart(cartId, productId);
  res.status(201).json(row);
}

export async function getCart(req: Request, res: Response) {
  const cartId = Number(req.params.cartId || 1);
  const data = await CheckoutService.getCartTotals(cartId);
  res.json(data);
}
