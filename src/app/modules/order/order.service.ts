import prisma from '../../../lib/prisma';

const createOrder = async (orderData: any) => {
  try {
    const order = await prisma.order.create({
      data: orderData,
    });
    return order;
  } catch (error) {
    console.log(error);
  }
};

export const orderService = { createOrder };
