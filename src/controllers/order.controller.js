import orderService from "../services/order.service.js";

class OrderController {
  async create(req, res) {
    try {
      const order = await orderService.create(req.body);
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const orders = await orderService.findAll();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getStatusStats(req, res) {
    try {
      const stats = await orderService.getStatusCount();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getAvgTotal(req, res) {
    try {
      const stats = await orderService.getAvgTotalByStatus();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default new OrderController();
