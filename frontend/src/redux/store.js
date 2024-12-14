import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './slices/filterSlice';
import booksReducer from './slices/bookSlice';
import errorReducer from './slices/errorSlice';

const store = configureStore({
  reducer: {
    books: booksReducer,
    filters: filtersReducer,
    error: errorReducer,
  },
});

export default store;
