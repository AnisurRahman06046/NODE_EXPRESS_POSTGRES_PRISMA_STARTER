import catchAsync from '../../utils/catchAsync';
import { Request, Response } from 'express';
import { orderService } from './order.service';

const createOrder = catchAsync(async (req: Request, res: Response) => {
  // Business logic for creating an order goes here
  const result = await orderService.createOrder(req.body);

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    data: result,
  });
});
export const orderController = {
  createOrder,
};
