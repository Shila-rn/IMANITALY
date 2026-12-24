import { apiSend } from './client';

export interface CheckoutData {
  full_name: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postal_code: string;
  note: string;
}

export const createOrder = (data: CheckoutData) =>
  apiSend<{ id: number; payment_url: string }>('POST', '/orders/checkout/', data);
