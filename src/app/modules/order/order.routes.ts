import { Router } from 'express';
import { orderController } from './order.controller';
import validateRequest from '../../middlewares/validateRequest';
import { createOrderSchema, updateOrderSchema } from './order.interface';

const router = Router();

router.post(
  '/',
  validateRequest(createOrderSchema),
  orderController.createOrder,
);

router.get('/', orderController.getAllOrders);

router.get('/:id', orderController.getOrderById);

router.patch(
  '/:id',
  validateRequest(updateOrderSchema),
  orderController.updateOrder,
);

router.delete('/:id', orderController.deleteOrder);

export const orderRoutes = router;
