// src/stores/store.js
import { create } from 'zustand';
import { productsAPI, operationsAPI, dashboardAPI } from '../api/client';

export const useStore = create((set, get) => ({
  // Auth state
  user: null,
  token: localStorage.getItem('token'),
  setUser: (user) => set({ user }),
  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  // Products state
  products: [],
  loadingProducts: false,
  fetchProducts: async () => {
    set({ loadingProducts: true });
    try {
      const response = await productsAPI.getAll();
      set({ products: response.data, loadingProducts: false });
    } catch (error) {
      console.error('Error fetching products:', error);
      set({ loadingProducts: false });
    }
  },
  addProduct: async (product) => {
    try {
      const response = await productsAPI.create(product);
      set({ products: [...get().products, response.data] });
      return response.data;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  },

  // Operations state
  operations: [],
  loadingOperations: false,
  fetchOperations: async (type) => {
    set({ loadingOperations: true });
    try {
      const response = await operationsAPI.getAll(type);
      set({ operations: response.data, loadingOperations: false });
    } catch (error) {
      console.error('Error fetching operations:', error);
      set({ loadingOperations: false });
    }
  },
  createOperation: async (operation) => {
    try {
      const response = await operationsAPI.create(operation);
      await get().fetchProducts(); // Refresh products to update stock
      return response.data;
    } catch (error) {
      console.error('Error creating operation:', error);
      throw error;
    }
  },

  // Dashboard state
  kpis: null,
  moveHistory: [],
  fetchKPIs: async () => {
    try {
      const response = await dashboardAPI.getKPIs();
      set({ kpis: response.data });
    } catch (error) {
      console.error('Error fetching KPIs:', error);
    }
  },
  fetchMoveHistory: async () => {
    try {
      const response = await dashboardAPI.getMoveHistory();
      set({ moveHistory: response.data });
    } catch (error) {
      console.error('Error fetching move history:', error);
    }
  },
}));