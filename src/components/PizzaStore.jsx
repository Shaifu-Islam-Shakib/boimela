import { orderPizza } from './redux/index.jsx';
import { connect } from 'react-redux';
const PizzaStore = (prop) => {
  console.log(prop);
  return (
    <div>
      <h2>Number of Pizza Base available: 1000</h2>
      <button className="bg-amber-400 p-1.5 mt-1.5 ml-10 rounded-2xl">Order Pizza</button>
    </div>
  );

};

const mapStateToProps = (state) => {
  return {
    pizaaBase: state.pizaaBase
  }
};
const mapDispatchToProps = (dispatch) => {
  return {
    orderPizza: () => dispatch(orderPizza())
  }
};
export default connect(mapStateToProps, mapDispatchToProps)(PizzaStore);