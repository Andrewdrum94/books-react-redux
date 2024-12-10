import * as a from './actionTypes';

export function changeTitleFilter(text) {
  return {
    type: a.CHANGE_TITLE_FILTER,
    payload: text,
  };
}

export function changeAuthorFilter(text) {
  return {
    type: a.CHANGE_AUTHOR_FILTER,
    payload: text,
  };
}

export function changeFavoriteFilter() {
  return {
    type: a.CHANGE_FAVORITE_FILTER,
  };
}

export function resetFilters() {
  return {
    type: a.RESET_FILTERS,
  };
}
