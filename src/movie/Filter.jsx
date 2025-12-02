
import { allBtn, watchBtn, unwatchBtn, filterDiv } from "./style.jsx";
const Filter = ({ onSetFilter }) => {
  return (
    <div style={{...filterDiv}}>
      <button style={{ ...allBtn }} onClick={() => onSetFilter('all')}>All</button>
      <button style={{ ...watchBtn }} onClick={() => onSetFilter('watched')}>Watched</button>
      <button style={{ ...unwatchBtn }} onClick={() => onSetFilter('unwatched')} >Unwatched</button>
    </div>
  );
};
export default Filter