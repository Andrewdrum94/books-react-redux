import * as actionTypes from './actionTypes';

export function addBookAction(book) {
  return {
    type: actionTypes.ADD_BOOK,
    payload: book,
  };
}

export function deleteBookAction(id) {
  return {
    type: actionTypes.DELETE_BOOK,
    payload: id,
  };
}

export function toggleBook(id) {
  return {
    type: actionTypes.TOGGLE_BOOK,
    payload: id,
  };
}
