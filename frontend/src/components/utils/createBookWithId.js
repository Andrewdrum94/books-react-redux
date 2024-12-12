import { v4 as uuidv4 } from 'uuid';

const createBookWithId = (book) => {
  return {
    ...book,
    favorite: false,
    id: uuidv4(),
  };
};

export default createBookWithId;
