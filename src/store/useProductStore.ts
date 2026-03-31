import { create } from 'zustand';
import axios from 'axios';
import type { IProduct, IProductResponse } from '../types/product';

interface ProductState {
  products: IProduct[];
  total: number;
  loading: boolean;
  error: string | null;
  fetchProducts: (limit: number, skip: number, sortBy?: string) => Promise<void>;
  fetchByCategory: (category: string, limit: number, skip: number, sortBy?: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,

  fetchProducts: async (limit, skip, sortBy = 'title') => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.get<IProductResponse>(`https://dummyjson.com/products`, {
        params: { limit, skip, sortBy, order: 'asc' }
      });
      set({ products: data.products, total: data.total, loading: false });
    } catch (err) {
      set({ error: 'Ошибка загрузки', loading: false });
    }
  },

  fetchByCategory: async (category, limit, skip, sortBy = 'title') => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.get<IProductResponse>(
        `https://dummyjson.com/products/category/${category}`, 
        { params: { limit, skip, sortBy, order: 'asc' } }
      );
      set({ products: data.products, total: data.total, loading: false });
    } catch (err) {
      set({ error: 'Ошибка категории', loading: false });
    }
  },
}));