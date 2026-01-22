import prisma from '../../../lib/prisma';
import { TCreateOrder, TUpdateOrder } from './order.interface';
import { NotFoundError } from '../../errors';

const createOrder = async (orderData: TCreateOrder) => {
  const { items, ...orderDetails } = orderData;

  const order = await prisma.order.create({
    data: {
      ...orderDetails,
      items: {
        create: items,
      },
    },
    include: {
      items: true,
    },
  });

  return order;
};

const getAllOrders = async (filters?: { userId?: string; status?: string }) => {
  const where: Record<string, unknown> = {};

  if (filters?.userId) {
    where.userId = filters.userId;
  }
  if (filters?.status) {
    where.status = filters.status;
  }

  const orders = await prisma.order.findMany({
    where,
    include: {
      items: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return orders;
};

const getOrderById = async (orderId: string) => {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: true,
    },
  });

  if (!order) {
    throw new NotFoundError('Order not found', [
      { path: 'id', message: `Order with ID ${orderId} does not exist` },
    ]);
  }

  return order;
};

const updateOrder = async (orderId: string, updateData: TUpdateOrder) => {
  // Check if order exists
  await getOrderById(orderId);

  const order = await prisma.order.update({
    where: { id: orderId },
    data: updateData,
    include: {
      items: true,
    },
  });

  return order;
};

const deleteOrder = async (orderId: string) => {
  // Check if order exists
  await getOrderById(orderId);

  await prisma.order.delete({
    where: { id: orderId },
  });

  return null;
};

export const orderService = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
