import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  titleFilter: '',
  authorFilter: '',
  favoriteFilter: false,
};

// при использовании слайсов можно менять состояние!!!
const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    changeTitleFilter: (state, action) => {
      // здесь мы тупо присваиваем переменной титле новое значение
      state.titleFilter = action.payload;
      // return {...state, titleFilter: action.payload}
    },
    changeAuthorFilter: (state, action) => {
      //либо можем полностью присвоить state новый объект, но мы
      // обязаны тогда его вернуть
      state.authorFilter = action.payload;
    },
    changeFavoriteFilter: (state) => {
      state.favoriteFilter = !state.favoriteFilter;
    },
    resetFilters: () => {
      return initialState;
    },
  },
});

export const {
  changeTitleFilter,
  changeAuthorFilter,
  changeFavoriteFilter,
  resetFilters,
} = filterSlice.actions;

// вместо того, чтобы извлекать переменные в компоненте, принято извлекать их в слайсе
// и экспортировать
export const {
  titleFilter,
  authorFilter,
  favoriteFilter,
} = (state) => state.filters;
export default filterSlice.reducer;
