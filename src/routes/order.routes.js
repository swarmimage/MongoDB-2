import { Router } from "express";
import orderController from "../controllers/order.controller.js";

export const orderRoutes = () => {
  const router = Router();

  router.post("/", orderController.create);
  router.get("/", orderController.getAll);

  router.get("/stats/status-count", orderController.getStatusStats);
  router.get("/stats/avg-total", orderController.getAvgTotal);

  return router;
};
