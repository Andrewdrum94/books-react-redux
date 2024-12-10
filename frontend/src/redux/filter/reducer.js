import * as a from './actionTypes';

const initialState = {
  titleFilter: '',
  authorFilter: '',
  favoriteFilter: false,
};

function filterReducer(state = initialState, action) {
  switch (action.type) {
    case a.CHANGE_TITLE_FILTER:
      return { ...state, titleFilter: action.payload };
    case a.CHANGE_AUTHOR_FILTER:
      return { ...state, authorFilter: action.payload };
    case a.CHANGE_FAVORITE_FILTER:
      return { ...state, favoriteFilter: !state.favoriteFilter };
    case a.RESET_FILTERS:
      return { ...initialState };
    default:
      return state;
  }
}

export default filterReducer;
