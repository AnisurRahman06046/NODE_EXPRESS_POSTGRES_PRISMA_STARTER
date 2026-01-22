import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendApiResponse from '../../utils/sendApiResponse';
import { orderService } from './order.service';

const createOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await orderService.createOrder(req.body);
  sendApiResponse(res, httpStatus.CREATED, 'Order created successfully', result);
});

const getAllOrders = catchAsync(async (req: Request, res: Response) => {
  const { userId, status } = req.query;
  const filters = {
    userId: userId as string | undefined,
    status: status as string | undefined,
  };
  const result = await orderService.getAllOrders(filters);
  sendApiResponse(res, httpStatus.OK, 'Orders retrieved successfully', result);
});

const getOrderById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await orderService.getOrderById(id);
  sendApiResponse(res, httpStatus.OK, 'Order retrieved successfully', result);
});

const updateOrder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await orderService.updateOrder(id, req.body);
  sendApiResponse(res, httpStatus.OK, 'Order updated successfully', result);
});

const deleteOrder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await orderService.deleteOrder(id);
  sendApiResponse(res, httpStatus.OK, 'Order deleted successfully', null);
});

export const orderController = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
