import orderModel from "../models/order.model.js";

class OrderService {
  async create(data) {
    return await orderModel.create(data);
  }

  async getAll() {
    return await orderModel.find();
  }

  async getStatusCount() {
    return await orderModel.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);
  }

  async getAvgTotalByStatus() {
    return await Order.aggregate([
      {
        $group: {
          _id: "$status",
          avgTotal: { $avg: "$total" },
        },
      },
    ]);
  }
}

export default new OrderService();
