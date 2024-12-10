import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './books/reducer';
import filterReducer from './filter/reducer';
import filtersReducer from './slices/filterSlice';

const store = configureStore({
  reducer: {
    books: booksReducer,
    filters: filtersReducer,
  },
});

export default store;
