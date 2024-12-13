import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './slices/filterSlice';
import booksReducer from './slices/bookSlice';

const store = configureStore({
  reducer: {
    books: booksReducer,
    filters: filtersReducer,
  },
});

export default store;
