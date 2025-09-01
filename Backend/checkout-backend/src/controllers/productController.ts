import { Request, Response } from "express";
import { Product } from "../models"; // we'll export from models/index

export async function listProducts(_req: Request, res: Response) {
  const products = await Product.findAll({ attributes: ["id", "name", "price"], order: [["id", "ASC"]] });
  res.json(products);
}
