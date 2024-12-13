import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import createBookWithId from '../../components/utils/createBookWithId';

const initialState = [];

export const fetchBook = createAsyncThunk('books/fetchBook', async () => {
  const res = await axios.get('http://localhost:4000/random-book');
  return res.data;
});

const bookSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.push(action.payload);
    },
    deleteBook: (state, action) => {
      return state.filter((book) => book.id !== action.payload);
    },
    toggleBook: (state, action) => {
      state.forEach((book) => {
        if (book.id === action.payload) book.favorite = !book.favorite;
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchBook.fulfilled, (state, action) => {
      if (action.payload.title && action.payload.author)
        state.push(createBookWithId(action.payload, 'API'));
    });
  },
});

export const { addBook, deleteBook, toggleBook } = bookSlice.actions;

export default bookSlice.reducer;
