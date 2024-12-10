import { useSelector, useDispatch } from 'react-redux';
// import {
//   changeTitleFilter,
//   changeAuthorFilter,
//   changeFavoriteFilter,
//   resetFilters,
// } from '../../redux/filter/actionCreators';
import {
  changeTitleFilter,
  changeAuthorFilter,
  changeFavoriteFilter,
  resetFilters,
} from '../../redux/slices/filterSlice';
import './Filter.css';

function Filter() {
  const filters = useSelector((state) => state.filters);
  const dispatch = useDispatch();

  return (
    <div className="app-block filter">
      <h2>Filters</h2>
      <div className="filter-row">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Filter by Title"
            value={filters.titleFilter}
            onChange={(e) => dispatch(changeTitleFilter(e.target.value))}
          />
        </div>
        <div className="filter-group">
          <input
            type="text"
            placeholder="Filter by Author"
            value={filters.authorFilter}
            onChange={(e) => dispatch(changeAuthorFilter(e.target.value))}
          />
        </div>
        <div className="filter-group">
          <label>
            <input
              type="checkbox"
              checked={filters.favoriteFilter}
              onChange={(e) => {
                console.log(e.target.value);
                dispatch(changeFavoriteFilter());
              }}
            />
            Only Favorite
          </label>
        </div>
        <button type="submit" onClick={() => dispatch(resetFilters())}>
          Reset Filters
        </button>
      </div>
    </div>
  );
}

export default Filter;
