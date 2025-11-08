import axios from 'axios';

const API_BASE_URL = 'https://ouafh2cgn0.execute-api.us-east-1.amazonaws.com/prod';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Customer {
  customer_id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registration_date: string;
  created_at: string;
  updated_at: string;
}

export interface CreateCustomerRequest {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export const customerService = {
  async getCustomers(search?: string): Promise<{ customers: Customer[]; count: number }> {
    const params = search ? { search } : {};
    const response = await api.get('/customers', { params });
    return response.data;
  },

  async getCustomer(id: string): Promise<Customer> {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  async createCustomer(customer: CreateCustomerRequest): Promise<Customer> {
    const response = await api.post('/customers', customer);
    return response.data;
  },

  async updateCustomer(id: string, customer: CreateCustomerRequest): Promise<Customer> {
    const response = await api.put(`/customers/${id}`, customer);
    return response.data;
  },

  async deleteCustomer(id: string): Promise<void> {
    await api.delete(`/customers/${id}`);
  },
};
