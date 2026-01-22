import { z } from 'zod';

// Order status enum matching Prisma schema
export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  FAILED: 'FAILED',
} as const;

export const PaymentStatus = {
  PENDING: 'PENDING',
  PAID: 'PAID',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
} as const;

// Zod schema for order item
export const orderItemSchema = z.object({
  productId: z.string().uuid('Invalid product ID'),
  quantity: z.number().int().positive('Quantity must be positive'),
  price: z.number().positive('Price must be positive'),
});

// Zod schema for creating order
export const createOrderSchema = z.object({
  body: z.object({
    orderNumber: z.string().min(1, 'Order number is required'),
    userId: z.string().min(1, 'User ID is required'),
    totalAmount: z.number().positive('Total amount must be positive'),
    currency: z.string().default('USD'),
    paymentMethod: z.string().optional(),
    items: z.array(orderItemSchema).min(1, 'At least one item is required'),
  }),
});

// Zod schema for updating order
export const updateOrderSchema = z.object({
  body: z.object({
    status: z.enum([
      'PENDING',
      'CONFIRMED',
      'PROCESSING',
      'SHIPPED',
      'DELIVERED',
      'CANCELLED',
      'FAILED',
    ]).optional(),
    paymentStatus: z.enum(['PENDING', 'PAID', 'FAILED', 'REFUNDED']).optional(),
    paymentMethod: z.string().optional(),
  }),
});

// TypeScript types inferred from Zod schemas
export type TOrderItem = z.infer<typeof orderItemSchema>;
export type TCreateOrder = z.infer<typeof createOrderSchema>['body'];
export type TUpdateOrder = z.infer<typeof updateOrderSchema>['body'];
