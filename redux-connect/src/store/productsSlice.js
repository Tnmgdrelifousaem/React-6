import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 1,
      name: 'Ноутбук ASUS',
      description: 'Игровой ноутбук с процессором Intel Core i7',
      price: 89999,
      available: true
    },
    {
      id: 2,
      name: 'Смартфон Samsung',
      description: 'Флагманский смартфон с AMOLED дисплеем',
      price: 59999,
      available: true
    },
    {
      id: 3,
      name: 'Наушники Sony',
      description: 'Беспроводные наушники с шумоподавлением',
      price: 14999,
      available: false
    }
  ]
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Date.now(),
        available: true
      };
      state.items.push(newProduct);
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(product => product.id !== action.payload);
    },
    updateProduct: (state, action) => {
      const index = state.items.findIndex(product => product.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload.updates };
      }
    },
    toggleAvailability: (state, action) => {
      const product = state.items.find(item => item.id === action.payload);
      if (product) {
        product.available = !product.available;
      }
    }
  },
});

export const { addProduct, deleteProduct, updateProduct, toggleAvailability } = productsSlice.actions;
export default productsSlice.reducer;